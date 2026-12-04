
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// 1. SCENE SETUP
// ==========================================

const container = document.getElementById('scene');

const scene = new THREE.Scene();
scene.background = null;
scene.fog = new THREE.FogExp2(0x08151d, 0.035);

const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 4.5, 11);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

container.appendChild(renderer.domElement);

// ==========================================
// 2. CAMERA CONTROLS
// ==========================================

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.autoRotate = true;
controls.autoRotateSpeed = 1.2;

controls.minDistance = 5;
controls.maxDistance = 18;

controls.maxPolarAngle = Math.PI / 2 + 0.1;

// ==========================================
// 3. LIGHTING
// ==========================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.1
);

scene.add(ambientLight);

const mainLight = new THREE.PointLight(
    0xffd58a,
    100,
    30
);

mainLight.position.set(4, 7, 5);
scene.add(mainLight);

const greenLight = new THREE.PointLight(
    0x00ff88,
    55,
    20
);

greenLight.position.set(-5, 3, -3);
scene.add(greenLight);

const blueLight = new THREE.PointLight(
    0x4488ff,
    45,
    20
);

blueLight.position.set(2, 2, -5);
scene.add(blueLight);

// ==========================================
// 4. CHRISTMAS TREE GROUP
// ==========================================

const tree = new THREE.Group();
scene.add(tree);

const greenMaterials = [
    0x075c32,
    0x08723c,
    0x096b36,
    0x0b8245
];

const treeLayers = [
    { y: 1.0, radius: 1.8, height: 2.5 },
    { y: 2.2, radius: 1.5, height: 2.2 },
    { y: 3.3, radius: 1.2, height: 2.0 },
    { y: 4.3, radius: 0.85, height: 1.8 }
];

treeLayers.forEach((layer, index) => {

    const geometry = new THREE.ConeGeometry(
        layer.radius,
        layer.height,
        48,
        8
    );

    const material = new THREE.MeshStandardMaterial({
        color: greenMaterials[index],
        roughness: 0.75,
        metalness: 0.05,
        flatShading: true
    });

    const cone = new THREE.Mesh(geometry, material);

    cone.position.y = layer.y + layer.height / 2;

    cone.castShadow = true;
    cone.receiveShadow = true;

    tree.add(cone);
});

// ==========================================
// 5. TREE TRUNK
// ==========================================

const trunkGeometry = new THREE.CylinderGeometry(
    0.3, 0.4, 1.5, 16
);

const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x75401d,
    roughness: 0.9
});

const trunk = new THREE.Mesh(
    trunkGeometry,
    trunkMaterial
);

trunk.position.y = 0.3;
trunk.castShadow = true;

tree.add(trunk);

// ==========================================
// 6. CHRISTMAS ORNAMENTS
// ==========================================

const ornamentColors = [
    0xff2020,
    0xffd700,
    0x1688ff,
    0xff55cc,
    0xffffff
];

const ornamentGeometry = new THREE.SphereGeometry(
    0.085, 16, 16
);

for (let i = 0; i < 75; i++) {

    const y = 0.7 + Math.random() * 5.2;

    const maxRadius = 1.8 * (1 - y / 6.5);

    const angle = Math.random() * Math.PI * 2;
    const radius = maxRadius * (0.7 + Math.random() * 0.25);

    const material = new THREE.MeshStandardMaterial({
        color: ornamentColors[
            Math.floor(Math.random() * ornamentColors.length)
        ],
        metalness: 0.65,
        roughness: 0.2,
        emissive: ornamentColors[
            Math.floor(Math.random() * ornamentColors.length)
        ],
        emissiveIntensity: 0.35
    });

    const ornament = new THREE.Mesh(
        ornamentGeometry,
        material
    );

    ornament.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
    );

    tree.add(ornament);
}

// ==========================================
// 7. CHRISTMAS LIGHTS / LED
// ==========================================

const lightColors = [
    0xff0000,
    0xffd700,
    0x00ffff,
    0xff44ff,
    0xffffff,
    0x00ff66
];

const ledGeometry = new THREE.SphereGeometry(
    0.045, 10, 10
);

const ledObjects = [];

for (let i = 0; i < 130; i++) {

    const y = 0.7 + Math.random() * 5.2;
    const maxRadius = 1.8 * (1 - y / 6.5);

    const angle = i * 2.39996;
    const radius = maxRadius * 0.93;

    const color = lightColors[i % lightColors.length];

    const material = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 2.5
    });

    const led = new THREE.Mesh(
        ledGeometry,
        material
    );

    led.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
    );

    tree.add(led);
    ledObjects.push(led);
}

// ==========================================
// 8. GOLDEN GARLAND
// ==========================================

const garlandPoints = [];

for (let i = 0; i <= 500; i++) {

    const t = i / 500;
    const y = 0.6 + t * 5.3;

    const radius = 1.85 * (1 - t) * 0.95;

    const angle = t * Math.PI * 2 * 9;

    garlandPoints.push(
        new THREE.Vector3(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        )
    );
}

const garlandGeometry = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(garlandPoints),
    500,
    0.018,
    6,
    false
);

const garlandMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd36b,
    metalness: 0.8,
    roughness: 0.25,
    emissive: 0x805000,
    emissiveIntensity: 0.5
});

tree.add(
    new THREE.Mesh(garlandGeometry, garlandMaterial)
);

// ==========================================
// 9. 3D GOLDEN STAR
// ==========================================

const starShape = new THREE.Shape();

const outerRadius = 0.42;
const innerRadius = 0.19;

for (let i = 0; i < 10; i++) {

    const radius = i % 2 === 0
        ? outerRadius
        : innerRadius;

    const angle = (i * Math.PI / 5) - Math.PI / 2;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) {
        starShape.moveTo(x, y);
    } else {
        starShape.lineTo(x, y);
    }
}

starShape.closePath();

const starGeometry = new THREE.ExtrudeGeometry(
    starShape,
    {
        depth: 0.13,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.035,
        bevelThickness: 0.04
    }
);

const starMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd700,
    metalness: 0.9,
    roughness: 0.15,
    emissive: 0xffaa00,
    emissiveIntensity: 1.5
});

const star = new THREE.Mesh(
    starGeometry,
    starMaterial
);

star.position.set(0, 6.1, 0);
tree.add(star);

const starLight = new THREE.PointLight(
    0xffd700,
    45,
    8
);

starLight.position.set(0, 6.3, 0);
tree.add(starLight);

// ==========================================
// 10. TREE BASE
// ==========================================

const baseGeometry = new THREE.CylinderGeometry(
    0.7, 0.8, 0.15, 48
);

const baseMaterial = new THREE.MeshStandardMaterial({
    color: 0x8b5e23,
    metalness: 0.6,
    roughness: 0.4
});

const base = new THREE.Mesh(
    baseGeometry,
    baseMaterial
);

base.position.y = -0.45;
tree.add(base);

// ==========================================
// 11. FLOOR
// ==========================================

const floorGeometry = new THREE.CircleGeometry(
    200, 64
);

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a1d21,
    roughness: 0.9
});

const floor = new THREE.Mesh(
    floorGeometry,
    floorMaterial
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.55;
floor.receiveShadow = true;

scene.add(floor);

// Decorative platform
const platformGeometry = new THREE.CylinderGeometry(
    2.4, 2.5, 0.12, 64
);

const platformMaterial = new THREE.MeshStandardMaterial({
    color: 0x153c32,
    metalness: 0.5,
    roughness: 0.4
});

const platform = new THREE.Mesh(
    platformGeometry,
    platformMaterial
);

platform.position.y = -0.49;
scene.add(platform);

// ==========================================
// 12. SNOW PARTICLES
// ==========================================

const snowCount = 1800;

const snowPositions = new Float32Array(
    snowCount * 3
);

const snowSpeeds = [];

for (let i = 0; i < snowCount; i++) {

    snowPositions[i * 3] =
        (Math.random() - 0.5) * 22;

    snowPositions[i * 3 + 1] =
        Math.random() * 16;

    snowPositions[i * 3 + 2] =
        (Math.random() - 0.5) * 22;

    snowSpeeds.push(
        0.015 + Math.random() * 0.035
    );
}

const snowGeometry = new THREE.BufferGeometry();

snowGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(snowPositions, 3)
);

const snowMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.055,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
});

const snow = new THREE.Points(
    snowGeometry,
    snowMaterial
);

scene.add(snow);

// ==========================================
// 13. BACKGROUND STARS
// ==========================================

const starCount = 500;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {

    starPositions[i * 3] =
        (Math.random() - 0.5) * 35;

    starPositions[i * 3 + 1] =
        Math.random() * 20;

    starPositions[i * 3 + 2] =
        -5 - Math.random() * 20;
}

const skyGeometry = new THREE.BufferGeometry();

skyGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(starPositions, 3)
);

const skyMaterial = new THREE.PointsMaterial({
    color: 0xffe9bd,
    size: 0.045,
    transparent: true,
    opacity: 0.65
});

const skyStars = new THREE.Points(
    skyGeometry,
    skyMaterial
);

scene.add(skyStars);

// ==========================================
// 14. ORIGINAL CHRISTMAS MELODY
// ==========================================

let audioContext = null;
let musicEnabled = false;
let melodyTimer = null;
let noteIndex = 0;

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 587.33, 659.25, 783.99,
    698.46, 659.25, 587.33, 523.25
];

function playNote(frequency) {

    if (!audioContext || !musicEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.12,
        audioContext.currentTime + 0.04
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.7
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.75);
}

function toggleMusic() {

    if (!audioContext) {
        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    musicEnabled = !musicEnabled;

    const button = document.getElementById('musicBtn');

    if (musicEnabled) {

        button.innerHTML = '<span>♫</span> Music ON';
        button.classList.add('active');

        playNote(melody[noteIndex]);

        melodyTimer = setInterval(() => {

            noteIndex = (noteIndex + 1) % melody.length;
            playNote(melody[noteIndex]);

        }, 500);

    } else {

        button.innerHTML = '<span>♫</span> Music OFF';
        button.classList.remove('active');

        clearInterval(melodyTimer);
    }
}

// ==========================================
// 15. BUTTON CONTROLS
// ==========================================

const rotateBtn = document.getElementById('rotateBtn');
const musicBtn = document.getElementById('musicBtn');
const snowBtn = document.getElementById('snowBtn');
const resetBtn = document.getElementById('resetBtn');

rotateBtn.addEventListener('click', () => {

    controls.autoRotate = !controls.autoRotate;

    rotateBtn.classList.toggle('active');

});

musicBtn.addEventListener('click', toggleMusic);

let snowEnabled = true;

snowBtn.addEventListener('click', () => {

    snowEnabled = !snowEnabled;

    snow.visible = snowEnabled;

    snowBtn.classList.toggle('active');

    snowBtn.innerHTML = snowEnabled
        ? '<span>❄</span> Snow ON'
        : '<span>❄</span> Snow OFF';
});

resetBtn.addEventListener('click', () => {

    camera.position.set(0, 4.5, 11);

    controls.target.set(0, 2.7, 0);

    controls.update();

    tree.rotation.y = 0;
});

// ==========================================
// 16. ANIMATION LOOP
// ==========================================

controls.target.set(0, 2.7, 0);
controls.update();

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Tree animation
    star.rotation.y = elapsed * 0.8;
    star.rotation.z = Math.sin(elapsed * 2) * 0.08;

    // LED blinking
    ledObjects.forEach((led, i) => {

        led.material.emissiveIntensity =
            1.2 + Math.sin(elapsed * 4 + i) * 1.5;

    });

    // Snow falling
    const positions = snow.geometry.attributes.position.array;

    for (let i = 0; i < snowCount; i++) {

        positions[i * 3 + 1] -= snowSpeeds[i];

        positions[i * 3] += Math.sin(
            elapsed + i
        ) * 0.002;

        if (positions[i * 3 + 1] < -1) {

            positions[i * 3 + 1] = 15;

            positions[i * 3] =
                (Math.random() - 0.5) * 22;

        }
    }

    snow.geometry.attributes.position.needsUpdate = true;

    controls.update();

    renderer.render(scene, camera);
}

animate();

// ==========================================
// 17. RESPONSIVE RESIZE
// ==========================================

window.addEventListener('resize', () => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
});

// ==========================================
// 18. REMOVE LOADING SCREEN
// ==========================================

document.getElementById('loader').classList.add('hidden');
