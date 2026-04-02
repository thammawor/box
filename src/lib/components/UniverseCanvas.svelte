<script lang="ts">
	import { onMount } from 'svelte';
	import * as THREE from 'three';

	export type CelestialBody = {
		name: string;
		x: number; // 0-7
		y: number; // 0-7
		z: number; // 0-7
		color: string;
		size: number;
		type: 'planet' | 'star' | 'nakshatra' | 'element';
	};

	let container: HTMLDivElement;
	let scene: THREE.Scene;
	let camera: THREE.PerspectiveCamera;
	let renderer: THREE.WebGLRenderer;
	let cubes: THREE.Mesh[] = [];
	let bodies: THREE.Mesh[] = [];
	let forceLines: THREE.Line[] = [];

	let { celestialBodies = [] }: { celestialBodies?: CelestialBody[] } = $props();

	let rotationSpeed = $state(0.001);
	let isRotating = $state(true);
	let showForceLines = $state(true);

	onMount(() => {
		init();
		animate();

		return () => {
			cleanup();
		};
	});

	function init() {
		// Scene
		scene = new THREE.Scene();
		scene.background = new THREE.Color(0x0a0a1a);

		// Camera
		camera = new THREE.PerspectiveCamera(
			75,
			container.clientWidth / container.clientHeight,
			0.1,
			1000
		);
		camera.position.set(10, 8, 10);
		camera.lookAt(4, 4, 4);

		// Renderer
		renderer = new THREE.WebGLRenderer({ antialias: true });
		renderer.setSize(container.clientWidth, container.clientHeight);
		renderer.setPixelRatio(window.devicePixelRatio);
		container.appendChild(renderer.domElement);

		// Create 8x8x8 grid
		createGrid();

		// Add celestial bodies
		addCelestialBodies(celestialBodies);

		// Lights
		const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
		scene.add(ambientLight);

		const pointLight = new THREE.PointLight(0xffffff, 1);
		pointLight.position.set(10, 10, 10);
		scene.add(pointLight);

		// Handle resize
		window.addEventListener('resize', onResize);
	}

	function createGrid() {
		const geometry = new THREE.BoxGeometry(0.9, 0.9, 0.9);
		
		for (let x = 0; x < 8; x++) {
			for (let y = 0; y < 8; y++) {
				for (let z = 0; z < 8; z++) {
					// Create wireframe cube
					const material = new THREE.MeshBasicMaterial({
						color: 0x333355,
						wireframe: true,
						transparent: true,
						opacity: 0.1
					});
					const cube = new THREE.Mesh(geometry, material);
					cube.position.set(x, y, z);
					scene.add(cube);
					cubes.push(cube);
				}
			}
		}

		// Add axis lines
		const axesHelper = new THREE.AxesHelper(8);
		scene.add(axesHelper);
	}

	function addCelestialBodies(bodyList: CelestialBody[]) {
		// Remove existing bodies
		bodies.forEach(body => scene.remove(body));
		forceLines.forEach(line => scene.remove(line));
		bodies = [];
		forceLines = [];

		// Find the center point (person)
		const center = bodyList.find(b => b.name === 'You (Birth)') || 
		              { x: 4, y: 4, z: 4 };

		bodyList.forEach(body => {
			const geometry = new THREE.SphereGeometry(body.size, 32, 32);
			const material = new THREE.MeshPhongMaterial({
				color: body.color,
				emissive: body.color,
				emissiveIntensity: body.force && body.force > 1 ? 0.8 : 0.5,
				transparent: true,
				opacity: 0.9
			});
			const sphere = new THREE.Mesh(geometry, material);
			sphere.position.set(body.x + 0.5, body.y + 0.5, body.z + 0.5);
			scene.add(sphere);
			bodies.push(sphere);

			// Add glow effect for strong planets
			if (body.force && body.force > 1) {
				const glowGeometry = new THREE.SphereGeometry(body.size * 2, 32, 32);
				const glowMaterial = new THREE.MeshBasicMaterial({
					color: body.color,
					transparent: true,
					opacity: 0.15
				});
				const glow = new THREE.Mesh(glowGeometry, glowMaterial);
				glow.position.copy(sphere.position);
				scene.add(glow);
			}

			// Draw force line to center
			if (showForceLines && body.name !== 'You (Birth)') {
				const points = [];
				points.push(new THREE.Vector3(body.x + 0.5, body.y + 0.5, body.z + 0.5));
				points.push(new THREE.Vector3(center.x + 0.5, center.y + 0.5, center.z + 0.5));
				
				const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
				const lineMaterial = new THREE.LineBasicMaterial({
					color: body.color,
					transparent: true,
					opacity: body.force ? Math.min(0.5, body.force / 10) : 0.2
				});
				
				const line = new THREE.Line(lineGeometry, lineMaterial);
				scene.add(line);
				forceLines.push(line);
			}
		});
	}

	function onResize() {
		if (!container) return;
		camera.aspect = container.clientWidth / container.clientHeight;
		camera.updateProjectionMatrix();
		renderer.setSize(container.clientWidth, container.clientHeight);
	}

	function animate() {
		requestAnimationFrame(animate);

		if (isRotating) {
			scene.rotation.y += rotationSpeed;
			scene.rotation.x += rotationSpeed * 0.5;
		}

		renderer.render(scene, camera);
	}

	function cleanup() {
		window.removeEventListener('resize', onResize);
		cubes.forEach(cube => {
			cube.geometry.dispose();
			(cube.material as THREE.Material).dispose();
		});
		bodies.forEach(body => {
			body.geometry.dispose();
			(body.material as THREE.Material).dispose();
		});
		renderer.dispose();
		if (container && renderer.domElement.parentNode === container) {
			container.removeChild(renderer.domElement);
		}
	}

	function toggleRotation() {
		isRotating = !isRotating;
	}

	function resetView() {
		scene.rotation.set(0, 0, 0);
		camera.position.set(10, 8, 10);
		camera.lookAt(4, 4, 4);
	}
</script>

<div class="universe-container">
	<div bind:this={container} class="canvas-container"></div>
	
	<div class="controls">
		<button onclick={toggleRotation}>
			{isRotating ? '⏸ Pause' : '▶ Play'}
		</button>
		<button onclick={resetView}>🔄 Reset</button>
		<button onclick={() => { showForceLines = !showForceLines; addCelestialBodies(celestialBodies); }}>
			{showForceLines ? '🔮 Hide Forces' : '✨ Show Forces'}
		</button>
	</div>

	<div class="legend">
		{#if celestialBodies.length > 0}
			<div class="legend-section">
				<h4>🪐 Planets</h4>
				{#each celestialBodies.filter(b => b.type === 'planet' && b.name !== 'You (Birth)') as body}
					<div class="legend-item">
						<span class="legend-dot" style="background: {body.color}; box-shadow: 0 0 10px {body.color}"></span>
						<div class="legend-info">
							<span class="legend-name">{body.name}</span>
							{#if body.sign}
								<span class="legend-sign">♈ {body.sign}</span>
							{/if}
							{#if body.angle !== undefined}
								<span class="legend-angle">{body.angle.toFixed(1)}°</span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
			
			<div class="legend-section">
				<h4>🌟 You</h4>
				<div class="legend-item">
					<span class="legend-dot" style="background: #fff; box-shadow: 0 0 15px #fff"></span>
					<span class="legend-name">Birth Center</span>
				</div>
			</div>
			
			<div class="legend-section">
				<h4>⭐ Zodiac Ring</h4>
				<p class="legend-note">Orange markers = 12 Zodiac Signs</p>
			</div>
			
			<div class="legend-section">
				<h4>🔮 Nakshatra Ring</h4>
				<p class="legend-note">Purple markers = 27 Lunar Mansions</p>
			</div>
		{/if}
	</div>
</div>

<style>
	.universe-container {
		position: relative;
		width: 100%;
		height: 500px;
		background: #0a0a1a;
		border-radius: 12px;
		overflow: hidden;
	}

	.canvas-container {
		width: 100%;
		height: 100%;
	}

	.controls {
		position: absolute;
		top: 1rem;
		right: 1rem;
		display: flex;
		gap: 0.5rem;
	}

	.controls button {
		padding: 0.5rem 1rem;
		background: rgba(255, 255, 255, 0.1);
		color: #fff;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 6px;
		cursor: pointer;
		font-size: 0.85rem;
		transition: all 0.2s;
	}

	.controls button:hover {
		background: rgba(255, 255, 255, 0.2);
	}

	.legend {
		position: absolute;
		bottom: 1rem;
		left: 1rem;
		background: rgba(0, 0, 0, 0.7);
		padding: 1rem;
		border-radius: 8px;
		max-height: 200px;
		overflow-y: auto;
	}

	.legend-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.25rem 0;
		color: #fff;
		font-size: 0.85rem;
	}

	.legend-dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.legend-info {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.legend-name {
		font-weight: 500;
	}

	.legend-sign {
		color: #f97316;
		font-size: 0.75rem;
	}

	.legend-angle {
		color: #888;
		font-size: 0.7rem;
		font-family: monospace;
	}

	.legend-section {
		margin-bottom: 1rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.legend-section:last-child {
		border-bottom: none;
	}

	.legend-section h4 {
		font-size: 0.8rem;
		font-weight: 600;
		color: #aaa;
		margin-bottom: 0.5rem;
	}

	.legend-note {
		color: #666;
		font-size: 0.75rem;
		font-style: italic;
	}
</style>
