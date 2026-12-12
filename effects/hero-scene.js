/* ============================================================
   hero-scene.js — Three.js effects for the hero section.

   Implements, per theme:
     [1] Themed 3D hero backdrop (scene swaps with the theme dropdown)
     [2] Theme-tinted particle field behind the panel
     [5] Scroll-driven camera (hero scrolls out -> camera path)
     [8] Cursor-reactive light (pointer drives a tinted point light)
   And, on themes whose aesthetic calls for it [4]:
     [4] Shader glitch on the hero title (hover -> RGB split + block
         displacement, rendered through a render-target post pass)

   Architecture notes:
   - Three.js is loaded lazily (dynamic import from CDN) only when the
     hero is visible, so it never blocks first paint.
   - Rendering pauses when the hero is off-screen or the tab is hidden.
   - Device pixel ratio is capped at 1.5.
   - prefers-reduced-motion: time-based animation freezes (static scene
     re-renders on scroll); the glitch effect is disabled entirely.
   - The canvas is transparent (alpha renderer) so the theme's own CSS
     background remains visible underneath.
   ============================================================ */

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const DPR_CAP = 1.5;

/* ===== Per-theme configuration =====
   scene: which backdrop builder runs
   particles: [colorA, colorB], count, size, opacity, additive?
   cursorLight: color + intensity for the pointer-driven light
   glitch: hero-title shader glitch (option 4)
   camera: base position; scroll(p) receives hero-scroll progress 0..1
*/
const THEME_CONFIG = {
	'AquaGlitch.css': {
		scene: 'y2k',
		particles: { colors: [0x00e5ff, 0xff3ec8], count: 350, size: 0.055, opacity: 0.55, additive: false },
		cursorLight: { color: 0x00e5ff, intensity: 30 },
		glitch: true,
		camera: { x: 0, y: 0.4, z: 7 },
		scroll: (cam, p) => { cam.position.y = 0.4 + p * 2.2; cam.rotation.x = -p * 0.25; }
	},
	'AmberRelay.css': {
		scene: 'terminal',
		particles: { colors: [0xffb000, 0x7a5200], count: 300, size: 0.05, opacity: 0.7, additive: true },
		cursorLight: { color: 0xffb000, intensity: 26 },
		glitch: true,
		camera: { x: 0, y: 0.4, z: 7 },
		scroll: (cam, p) => { cam.position.z = 7 + p * 5; cam.rotation.z = p * 0.12; }
	},
	'SageSignal.css': {
		scene: 'spa',
		particles: { colors: [0x9fc4c9, 0x4e9bb8], count: 250, size: 0.05, opacity: 0.45, additive: false },
		cursorLight: { color: 0x4e9bb8, intensity: 20 },
		glitch: false,
		camera: { x: 0, y: 0.4, z: 7 },
		scroll: (cam, p) => { cam.position.y = 0.4 - p * 1.4; }
	},
	'ConcreteVoid.css': {
		scene: 'corridor',
		particles: { colors: [0x9fa09d, 0x6a6b68], count: 220, size: 0.045, opacity: 0.5, additive: false },
		cursorLight: { color: 0xe8590c, intensity: 18 },
		glitch: false,
		camera: { x: 0, y: 0.6, z: 11 },
		scroll: (cam, p) => { cam.position.z = 11 - p * 8; }
	},
	'BioLume.css': {
		scene: 'culture',
		particles: { colors: [0x45e08a, 0x1a5c38], count: 320, size: 0.06, opacity: 0.65, additive: true },
		cursorLight: { color: 0x45e08a, intensity: 26 },
		glitch: false,
		camera: { x: 0, y: 0.4, z: 7 },
		scroll: (cam, p) => { cam.position.x = Math.sin(p * 1.6) * 2.4; cam.lookAt(0, 0.4, 0); }
	},
	'MissionPatch.css': {
		scene: 'capsule',
		particles: { colors: [0x8a94a6, 0x0b3d91], count: 300, size: 0.05, opacity: 0.55, additive: false },
		cursorLight: { color: 0xffffff, intensity: 18 },
		glitch: false,
		camera: { x: 0, y: 0.2, z: 7.5 },
		scroll: (cam, p) => { cam.position.y = 0.2 - p * 1.8; cam.rotation.x = p * 0.1; }
	},
	'NeonRain.css': {
		scene: 'raincity',
		particles: { colors: [0x00c8ff, 0xff2a92], count: 350, size: 0.055, opacity: 0.7, additive: true },
		cursorLight: { color: 0xff2a92, intensity: 30 },
		glitch: true,
		camera: { x: 0, y: 4.5, z: 8 },
		scroll: (cam, p) => { cam.position.y = 4.5 - p * 3.2; cam.lookAt(0, 0.5 - p * 1.5, -6); }
	}
};

const DEFAULT_CONFIG = {
	scene: 'spa',
	particles: { colors: [0x888888, 0x444444], count: 250, size: 0.05, opacity: 0.4, additive: false },
	cursorLight: { color: 0xffffff, intensity: 15 },
	glitch: false,
	camera: { x: 0, y: 0.4, z: 7 },
	scroll: (cam, p) => { cam.position.y = 0.4 + p * 1.2; }
};

/* ===== State ===== */
let THREE = null;
let renderer = null;
let scene = null;
let camera = null;
let sceneParts = null;      // { group, update(t, dt, p, pointer) }
let particles = null;       // [2] theme-tinted particle field
let cursorLight = null;
let config = DEFAULT_CONFIG;
let themeName = '';

/* Post-processing (glitch) state */
let renderTarget = null;
let quadScene = null;
let quadCamera = null;
let glitchMaterial = null;
let glitchUntil = 0;        // ms timestamp: glitch active until now
const GLITCH_MS = 420;

/* Input state */
const pointer = { x: 0, y: 0 };        // normalized -1..1
const lightPos = { x: 0, y: 0 };       // lerped world-space light target
let scrollProgress = 0;
let heroVisible = true;
let tabVisible = true;
let reducedMotion = false;
let lastTime = 0;

const clock = () => performance.now();

/* ===== Theme detection ===== */
function themeFromLink() {
	const link = document.getElementById('theme-stylesheet');
	if (!link) return '';
	const href = link.getAttribute('href') || '';
	const m = href.match(/([^/\\]+\.css)$/);
	return m ? m[1] : '';
}

/* ===== Scene builders — each returns { group, update } ===== */

function makeParticles() {
	const cfg = config.particles;
	const count = cfg.count;
	const positions = new Float32Array(count * 3);
	const colors = new Float32Array(count * 3);
	const c1 = new THREE.Color(cfg.colors[0]);
	const c2 = new THREE.Color(cfg.colors[1] ?? cfg.colors[0]);
	const tmp = new THREE.Color();
	for (let i = 0; i < count; i++) {
		positions[i * 3] = (Math.random() - 0.5) * 22;
		positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
		positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
		tmp.copy(c1).lerp(c2, Math.random());
		colors[i * 3] = tmp.r;
		colors[i * 3 + 1] = tmp.g;
		colors[i * 3 + 2] = tmp.b;
	}
	const geo = new THREE.BufferGeometry();
	geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
	const mat = new THREE.PointsMaterial({
		size: cfg.size,
		vertexColors: true,
		transparent: true,
		opacity: cfg.opacity,
		depthWrite: false,
		blending: cfg.additive ? THREE.AdditiveBlending : THREE.NormalBlending
	});
	const points = new THREE.Points(geo, mat);
	points.userData.spin = 0.015 + Math.random() * 0.01;
	return points;
}

function updateParticles(points, t, dt) {
	points.rotation.y += points.userData.spin * dt;
	points.rotation.x = Math.sin(t * 0.05) * 0.04;
}

/* -- AquaGlitch: drifting iridescent Y2K blobs -- */
function buildY2K() {
	const group = new THREE.Group();
	const geoA = new THREE.TorusKnotGeometry(0.85, 0.26, 90, 12);
	const geoB = new THREE.IcosahedronGeometry(0.95, 1);
	const geoC = new THREE.TorusGeometry(0.8, 0.3, 14, 40);
	const mats = [
		new THREE.MeshPhongMaterial({ color: 0xdfe9f5, shininess: 90, specular: 0x00e5ff }),
		new THREE.MeshPhongMaterial({ color: 0xe8dff0, shininess: 90, specular: 0xff3ec8 }),
		new THREE.MeshPhongMaterial({ color: 0xdff0ea, shininess: 90, specular: 0x00e5ff })
	];
	const blobs = [
		{ mesh: new THREE.Mesh(geoA, mats[0]), base: [-3.6, 1.6, -2] },
		{ mesh: new THREE.Mesh(geoB, mats[1]), base: [3.8, -1.2, -3] },
		{ mesh: new THREE.Mesh(geoC, mats[2]), base: [-3.0, -2.2, -4] }
	];
	for (const b of blobs) {
		b.mesh.position.set(...b.base);
		group.add(b.mesh);
	}
	const key = new THREE.DirectionalLight(0x00e5ff, 2.2);
	key.position.set(4, 5, 6);
	const rim = new THREE.DirectionalLight(0xff3ec8, 1.6);
	rim.position.set(-5, -3, 4);
	group.add(key, rim, new THREE.AmbientLight(0xffffff, 0.9));

	const update = (t, dt) => {
		blobs.forEach((b, i) => {
			b.mesh.rotation.x += dt * (0.15 + i * 0.06);
			b.mesh.rotation.y += dt * (0.2 + i * 0.04);
			b.mesh.position.y = b.base[1] + Math.sin(t * 0.5 + i * 2.1) * 0.35;
		});
	};
	return { group, update };
}

/* -- AmberRelay: wireframe signal sphere with ring -- */
function buildTerminal() {
	const group = new THREE.Group();
	const shell = new THREE.Mesh(
		new THREE.IcosahedronGeometry(1.9, 2),
		new THREE.MeshBasicMaterial({ color: 0xffb000, wireframe: true, transparent: true, opacity: 0.5 })
	);
	const core = new THREE.Mesh(
		new THREE.IcosahedronGeometry(1.1, 1),
		new THREE.MeshBasicMaterial({ color: 0x120d02 })
	);
	const ring = new THREE.Mesh(
		new THREE.TorusGeometry(2.8, 0.035, 8, 80),
		new THREE.MeshBasicMaterial({ color: 0xffb000, transparent: true, opacity: 0.7 })
	);
	ring.rotation.x = Math.PI / 2.4;
	group.add(shell, core, ring);
	group.position.y = 0.4;
	const ambient = new THREE.AmbientLight(0xffb000, 0.4);
	group.add(ambient);

	const update = (t, dt) => {
		shell.rotation.y += dt * 0.25;
		shell.rotation.x += dt * 0.07;
		ring.rotation.z += dt * 0.12;
		const pulse = 0.85 + Math.sin(t * 1.4) * 0.15;
		shell.material.opacity = 0.35 * pulse + 0.15;
	};
	return { group, update };
}

/* -- SageSignal: soft floating spheres -- */
function buildSpa() {
	const group = new THREE.Group();
	const colors = [0x9fc4c9, 0x4e9bb8, 0x7fa8a0, 0xb8d4d8];
	const blobs = [];
	const spots = [[-4, 1.8, -3], [4.2, 0.8, -4], [-3.4, -2, -5], [3.2, -2.4, -2.5], [0.5, 2.6, -6]];
	spots.forEach((s, i) => {
		const r = 0.35 + (i % 3) * 0.22;
		const mesh = new THREE.Mesh(
			new THREE.SphereGeometry(r, 20, 16),
			new THREE.MeshLambertMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.8 })
		);
		mesh.position.set(...s);
		group.add(mesh);
		blobs.push({ mesh, base: s[1], phase: i * 1.7 });
	});
	group.add(new THREE.AmbientLight(0xffffff, 1.1));
	const sun = new THREE.DirectionalLight(0xeaf4f2, 1.4);
	sun.position.set(3, 6, 5);
	group.add(sun);

	const update = (t) => {
		for (const b of blobs) {
			b.mesh.position.y = b.base + Math.sin(t * 0.35 + b.phase) * 0.3;
		}
	};
	return { group, update };
}

/* -- ConcreteVoid: monolithic corridor receding to a hazard light -- */
function buildCorridor() {
	const group = new THREE.Group();
	const concrete = new THREE.MeshLambertMaterial({ color: 0x9fa09d });
	const dark = new THREE.MeshLambertMaterial({ color: 0x6a6b68 });
	const pillar = new THREE.BoxGeometry(0.9, 7, 0.9);
	const lintel = new THREE.BoxGeometry(8.2, 0.9, 0.9);
	for (let i = 0; i < 9; i++) {
		const z = -i * 4.5;
		const left = new THREE.Mesh(pillar, i % 2 ? concrete : dark);
		left.position.set(-3.6, 0.5, z);
		const right = new THREE.Mesh(pillar, i % 2 ? concrete : dark);
		right.position.set(3.6, 0.5, z);
		const top = new THREE.Mesh(lintel, concrete);
		top.position.set(0, 4, z);
		group.add(left, right, top);
	}
	const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 60), dark);
	floor.rotation.x = -Math.PI / 2;
	floor.position.set(0, -3, -15);
	group.add(floor);
	const hazard = new THREE.PointLight(0xe8590c, 60, 40);
	hazard.position.set(0, 1, -34);
	group.add(hazard);
	group.add(new THREE.AmbientLight(0xd6d7d4, 1.0));
	const fill = new THREE.DirectionalLight(0xffffff, 0.8);
	fill.position.set(0, 8, 6);
	group.add(fill);

	const update = (t) => {
		hazard.intensity = 55 + Math.sin(t * 2.2) * 10;
	};
	return { group, update };
}

/* -- BioLume: pulsing culture blooms -- */
function buildCulture() {
	const group = new THREE.Group();
	const blooms = [];
	const spots = [[0, 0.4, -3, 1.3], [-2.6, -1.4, -5, 0.8], [2.8, 1.6, -6, 0.95]];
	spots.forEach((s, i) => {
		const mesh = new THREE.Mesh(
			new THREE.IcosahedronGeometry(s[3], 3),
			new THREE.MeshStandardMaterial({
				color: 0x0c1310,
				emissive: 0x45e08a,
				emissiveIntensity: 0.55,
				roughness: 0.4,
				transparent: true,
				opacity: 0.92
			})
		);
		mesh.position.set(s[0], s[1], s[2]);
		group.add(mesh);
		blooms.push({ mesh, phase: i * 2.2 });
	});
	const glow = new THREE.PointLight(0x45e08a, 25, 30);
	glow.position.set(0, 0.5, 0);
	group.add(glow, new THREE.AmbientLight(0x16241c, 1.2));

	const update = (t) => {
		blooms.forEach((b, i) => {
			const pulse = 1 + Math.sin(t * 1.05 + b.phase) * 0.09;
			b.mesh.scale.setScalar(pulse);
			b.mesh.material.emissiveIntensity = 0.45 + Math.sin(t * 1.05 + b.phase) * 0.2;
			b.mesh.rotation.y += 0.002 * (i + 1);
		});
		glow.intensity = 22 + Math.sin(t * 1.05) * 6;
	};
	return { group, update };
}

/* -- MissionPatch: low-poly capsule drifting against the stars -- */
function buildCapsule() {
	const group = new THREE.Group();
	const craft = new THREE.Group();
	const body = new THREE.Mesh(
		new THREE.CylinderGeometry(0.95, 0.95, 2.3, 18),
		new THREE.MeshLambertMaterial({ color: 0xe9ebeb })
	);
	const nose = new THREE.Mesh(
		new THREE.ConeGeometry(0.95, 1.5, 18),
		new THREE.MeshLambertMaterial({ color: 0xf97316 })
	);
	nose.position.y = 1.9;
	const band = new THREE.Mesh(
		new THREE.CylinderGeometry(0.98, 0.98, 0.3, 18),
		new THREE.MeshLambertMaterial({ color: 0x0b3d91 })
	);
	band.position.y = -0.4;
	const bell = new THREE.Mesh(
		new THREE.CylinderGeometry(0.55, 0.85, 0.7, 18),
		new THREE.MeshLambertMaterial({ color: 0x3a3f45 })
	);
	bell.position.y = -1.5;
	craft.add(body, nose, band, bell);
	craft.position.set(2.6, -0.4, -3);
	group.add(craft);
	group.add(new THREE.AmbientLight(0xffffff, 1.15));
	const sun = new THREE.DirectionalLight(0xffffff, 1.5);
	sun.position.set(-4, 5, 6);
	group.add(sun);

	const update = (t, dt, p) => {
		craft.rotation.y += dt * 0.3;
		// [5] launch: the capsule climbs as the page scrolls
		craft.position.y = -0.4 + p * 9 + Math.sin(t * 0.6) * 0.15;
	};
	return { group, update };
}

/* -- NeonRain: rain over a wet street with neon pools -- */
function buildRainCity() {
	const group = new THREE.Group();
	const RAIN = 500;
	const positions = new Float32Array(RAIN * 6);
	for (let i = 0; i < RAIN; i++) {
		const x = (Math.random() - 0.5) * 30;
		const y = Math.random() * 16 - 4;
		const z = (Math.random() - 0.5) * 24 - 4;
		positions[i * 6] = x;
		positions[i * 6 + 1] = y;
		positions[i * 6 + 2] = z;
		positions[i * 6 + 3] = x + 0.12;
		positions[i * 6 + 4] = y - 0.55;
		positions[i * 6 + 5] = z;
	}
	const rainGeo = new THREE.BufferGeometry();
	rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({
		color: 0x9fd8ff, transparent: true, opacity: 0.3
	}));
	group.add(rain);

	// building silhouettes
	const buildingMat = new THREE.MeshBasicMaterial({ color: 0x0a0e14 });
	const rng = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
	for (let i = 0; i < 10; i++) {
		const w = 1.5 + rng() * 2.5;
		const h = 4 + rng() * 9;
		const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2), buildingMat);
		const side = i % 2 ? 1 : -1;
		b.position.set(side * (4.5 + rng() * 6), h / 2 - 4.5, -6 - rng() * 14);
		group.add(b);
	}

	// wet street + neon pools
	const street = new THREE.Mesh(
		new THREE.PlaneGeometry(50, 50),
		new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.85, roughness: 0.35 })
	);
	street.rotation.x = -Math.PI / 2;
	street.position.y = -4.5;
	group.add(street);
	const magenta = new THREE.PointLight(0xff2a92, 55, 30);
	magenta.position.set(-5, 1.5, -5);
	const blue = new THREE.PointLight(0x00c8ff, 55, 30);
	blue.position.set(5, 1.5, -3);
	group.add(magenta, blue, new THREE.AmbientLight(0x101520, 1.4));

	const update = (t, dt) => {
		const arr = rainGeo.attributes.position.array;
		for (let i = 1; i < arr.length; i += 6) {
			arr[i] -= dt * 11;        // top vertex
			arr[i + 3] -= dt * 11;    // bottom vertex
			if (arr[i] < -4.5) {
				arr[i] += 16;
				arr[i + 3] += 16;
			}
		}
		rainGeo.attributes.position.needsUpdate = true;
		magenta.intensity = 50 + Math.sin(t * 7.3) * 6;
		blue.intensity = 50 + Math.sin(t * 5.1 + 2) * 6;
	};
	return { group, update };
}

const BUILDERS = {
	y2k: buildY2K,
	terminal: buildTerminal,
	spa: buildSpa,
	corridor: buildCorridor,
	culture: buildCulture,
	capsule: buildCapsule,
	raincity: buildRainCity
};

/* ===== Glitch post-processing (option 4) ===== */

const GLITCH_VERT = `
	varying vec2 vUv;
	void main() {
		vUv = uv;
		gl_Position = vec4(position, 1.0);
	}
`;

const GLITCH_FRAG = `
	uniform sampler2D uTex;
	uniform float uIntensity;
	uniform float uTime;
	varying vec2 vUv;

	float rand(vec2 co) {
		return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
	}

	void main() {
		vec2 uv = vUv;

		// horizontal block displacement, quantized bands
		float band = floor(uv.y * 28.0);
		float r = rand(vec2(band, floor(uTime * 18.0)));
		float trigger = step(0.72, r);
		uv.x += (r - 0.5) * 0.18 * uIntensity * trigger;

		// chromatic (RGB) split
		float off = 0.006 * uIntensity;
		vec4 cr = texture2D(uTex, uv + vec2(off, 0.0));
		vec4 cg = texture2D(uTex, uv);
		vec4 cb = texture2D(uTex, uv - vec2(off, 0.0));

		float a = max(max(cr.a, cg.a), cb.a);
		gl_FragColor = vec4(cr.r, cg.g, cb.b, a);
	}
`;

function setupGlitch(w, h) {
	renderTarget = new THREE.WebGLRenderTarget(Math.max(1, Math.floor(w * getDPR())), Math.max(1, Math.floor(h * getDPR())));
	glitchMaterial = new THREE.ShaderMaterial({
		uniforms: {
			uTex: { value: renderTarget.texture },
			uIntensity: { value: 0 },
			uTime: { value: 0 }
		},
		vertexShader: GLITCH_VERT,
		fragmentShader: GLITCH_FRAG,
		transparent: true,
		depthTest: false,
		depthWrite: false
	});
	quadScene = new THREE.Scene();
	quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glitchMaterial));
	quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
}

function renderFrame(t) {
	if (config.glitch && glitchMaterial) {
		const elapsed = clock();
		let intensity = 0;
		if (elapsed < glitchUntil) {
			const remain = (glitchUntil - elapsed) / GLITCH_MS;
			intensity = Math.min(1, remain * 1.6);   // fast attack, clean fade-out
		}
		if (intensity > 0.001) {
			renderer.setRenderTarget(renderTarget);
			renderer.render(scene, camera);
			renderer.setRenderTarget(null);
			glitchMaterial.uniforms.uIntensity.value = intensity;
			glitchMaterial.uniforms.uTime.value = t;
			renderer.render(quadScene, quadCamera);
			return;
		}
	}
	renderer.setRenderTarget(null);
	renderer.render(scene, camera);
}

/* ===== Build / rebuild per theme ===== */

function getDPR() {
	return Math.min(window.devicePixelRatio || 1, DPR_CAP);
}

function disposeScene() {
	if (!sceneParts) return;
	sceneParts.group.traverse((obj) => {
		if (obj.geometry) obj.geometry.dispose();
		if (obj.material) {
			const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
			for (const m of mats) m.dispose();
		}
	});
	scene.remove(sceneParts.group);
	sceneParts = null;
}

function buildForTheme(name) {
	themeName = name;
	config = THEME_CONFIG[name] || DEFAULT_CONFIG;
	disposeScene();

	scene = new THREE.Scene();
	camera = new THREE.PerspectiveCamera(58, 1, 0.1, 120);
	camera.position.set(config.camera.x, config.camera.y, config.camera.z);

	// [2] theme-tinted particle field
	particles = makeParticles();
	scene.add(particles);

	// [1] themed backdrop
	sceneParts = BUILDERS[config.scene]();
	scene.add(sceneParts.group);

	// [8] cursor-reactive light
	cursorLight = new THREE.PointLight(config.cursorLight.color, config.cursorLight.intensity, 30, 1.8);
	cursorLight.position.set(0, 1, 4);
	scene.add(cursorLight);

	resize();
	if (reducedMotion) renderOnce();
}

/* ===== Layout ===== */

function resize() {
	const host = document.getElementById('hero-canvas');
	if (!host || !renderer) return;
	const w = host.clientWidth;
	const h = host.clientHeight;
	if (w === 0 || h === 0) return;
	renderer.setPixelRatio(getDPR());
	renderer.setSize(w, h, false);
	camera.aspect = w / h;
	camera.updateProjectionMatrix();
	if (renderTarget) renderTarget.setSize(Math.floor(w * getDPR()), Math.floor(h * getDPR()));
	if (reducedMotion) renderOnce();
}

/* ===== Render loop ===== */

function scrollProgressNow() {
	const hero = document.getElementById('hero');
	if (!hero) return 0;
	const range = Math.max(1, hero.offsetHeight);
	return Math.min(1, Math.max(0, window.scrollY / range));
}

function renderOnce() {
	// Reduced motion: draw one settled frame (scene + scroll camera only).
	const p = scrollProgressNow();
	config.scroll(camera, p);
	if (sceneParts) sceneParts.update(0, 0, p, pointer);
	renderFrame(0);
}

function tick(now) {
	requestAnimationFrame(tick);
	const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
	lastTime = now;
	if (!heroVisible || !tabVisible) return;

	const t = reducedMotion ? 0 : now / 1000;
	scrollProgress = scrollProgressNow();

	// [5] scroll-driven camera
	config.scroll(camera, scrollProgress);

	// [8] cursor light easing toward the pointer
	lightPos.x += (pointer.x * 7 - lightPos.x) * 0.06;
	lightPos.y += (pointer.y * 4 + 1 - lightPos.y) * 0.06;
	cursorLight.position.set(lightPos.x, lightPos.y, 4);

	if (sceneParts) sceneParts.update(t, reducedMotion ? 0 : dt, scrollProgress, pointer);
	if (particles) updateParticles(particles, t, reducedMotion ? 0 : dt);

	if (reducedMotion && !needsStaticRedraw) {
		// Static scene: only redraw when scroll or size changed.
		return;
	}
	needsStaticRedraw = false;
	renderFrame(t);
}

let needsStaticRedraw = true;

/* ===== Input listeners ===== */

function bindEvents(hero) {
	window.addEventListener('pointermove', (e) => {
		pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
		pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
		if (reducedMotion) {
			needsStaticRedraw = true;
		}
	}, { passive: true });

	window.addEventListener('scroll', () => {
		if (reducedMotion) needsStaticRedraw = true;
	}, { passive: true });

	window.addEventListener('resize', resize);

	document.addEventListener('visibilitychange', () => {
		tabVisible = !document.hidden;
	});

	// Pause rendering when the hero is off-screen
	const io = new IntersectionObserver((entries) => {
		heroVisible = entries[0].isIntersecting;
	}, { threshold: 0 });
	io.observe(hero);

	// Theme swaps rebuild the scene
	const link = document.getElementById('theme-stylesheet');
	if (link) {
		new MutationObserver(() => {
			const name = themeFromLink();
			if (name && name !== themeName && scene) {
				buildForTheme(name);
				// (Re)create the glitch pass when entering a glitch theme
				if (config.glitch && !glitchMaterial) {
					const host = document.getElementById('hero-canvas');
					setupGlitch(host ? host.clientWidth : 1, host ? host.clientHeight : 1);
				}
				bindGlitchTrigger();
			}
		}).observe(link, { attributes: true, attributeFilter: ['href'] });
	}
}

let glitchBound = false;
function bindGlitchTrigger() {
	if (glitchBound) return;
	const title = document.querySelector('.hero-title');
	if (!title) return;
	glitchBound = true;
	title.addEventListener('pointerenter', () => {
		if (!reducedMotion) glitchUntil = clock() + GLITCH_MS;
	});
}

/* ===== Boot ===== */

async function init() {
	const hero = document.getElementById('hero');
	if (!hero) return;

	reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// Canvas host (transparent, behind the panel)
	const host = document.createElement('div');
	host.id = 'hero-canvas';
	host.setAttribute('aria-hidden', 'true');
	host.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;';
	hero.prepend(host);

	try {
		THREE = await import(THREE_URL);
		renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
		renderer.setClearColor(0x000000, 0);
	} catch (err) {
		// No WebGL / CDN unavailable: the theme's CSS backdrop stands in.
		host.remove();
		return;
	}

	renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
	host.appendChild(renderer.domElement);

	buildForTheme(themeFromLink());
	if (config.glitch) setupGlitch(host.clientWidth || 1, host.clientHeight || 1);
	if (config.glitch) bindGlitchTrigger();
	bindEvents(hero);

	lastTime = clock();
	requestAnimationFrame(tick);
}

// Lazy start: only load Three.js once the hero is on screen.
function boot() {
	const hero = document.getElementById('hero');
	if (!hero) return;
	if (!('IntersectionObserver' in window)) {
		init();
		return;
	}
	const io = new IntersectionObserver((entries) => {
		if (entries[0].isIntersecting) {
			io.disconnect();
			init();
		}
	}, { threshold: 0 });
	io.observe(hero);
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', boot);
} else {
	boot();
}