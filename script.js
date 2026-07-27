import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

const container = document.getElementById("scene-container");

// scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
camera.position.set(0, 3.5, 40);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(container.clientWidth, container.clientHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0px';
labelRenderer.domElement.style.pointerEvents = 'none';
container.appendChild(labelRenderer.domElement);

// lighting
scene.add(new THREE.AmbientLight(0xffffff, 2.3));

const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
mainLight.position.set(12, 22, 18);
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
fillLight.position.set(-12, -5, -10);
scene.add(fillLight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 18;
controls.maxDistance = 60;
controls.minPolarAngle = Math.PI / 3;
controls.maxPolarAngle = Math.PI / 2 + 0.1;

// canvas bg sprites
function makeBgSpriteTex(sym) {
    let cvs = document.createElement('canvas');
    cvs.width = cvs.height = 128;
    let ctx = cvs.getContext('2d');
    ctx.font = '90px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sym, 64, 64);
    let tex = new THREE.CanvasTexture(cvs);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

const bgGroup = new THREE.Group();
const bgTexs = ['😂', '❤️', '😍', '😭', '😘'].map(s => makeBgSpriteTex(s));

const cols = 25,
    rows = 12;
const w = 220,
    h = 110;
const cellW = w / cols,
    cellH = h / rows;

for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
        let tex = bgTexs[Math.floor(Math.random() * bgTexs.length)];
        let mat = new THREE.SpriteMaterial({
            map: tex,
            transparent: true,
            opacity: 0.12 + Math.random() * 0.18,
            depthWrite: false
        });
        let sp = new THREE.Sprite(mat);
        let jx = (Math.random() - 0.5) * cellW * 0.7;
        let jy = (Math.random() - 0.5) * cellH * 0.7;

        sp.position.set(-w / 2 + i * cellW + cellW / 2 + jx, -h / 2 + j * cellH + cellH / 2 + jy, -15 - Math.random() * 35);

        let scale = 2.0 + Math.random() * 3.0;
        sp.scale.set(scale, scale, 1);
        sp.material.rotation = (Math.random() - 0.5) * Math.PI * 2;
        bgGroup.add(sp);
    }
}
scene.add(bgGroup);

function getHeartGeo() {
    let shape = new THREE.Shape();
    shape.moveTo(0.25, 0.25);
    shape.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
    shape.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
    shape.bezierCurveTo(-0.3, 0.55, -0.15, 0.77, 0.25, 0.95);
    shape.bezierCurveTo(0.65, 0.77, 0.8, 0.55, 0.8, 0.35);
    shape.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
    shape.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);

    let geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.4,
        bevelEnabled: true,
        bevelSegments: 8,
        steps: 2,
        bevelSize: 0.12,
        bevelThickness: 0.12
    });
    geo.center();
    geo.rotateZ(Math.PI);
    geo.rotateY(Math.PI / 2);
    geo.computeVertexNormals();
    geo.scale(3.4, 3.4, 3.4);
    return geo;
}

const emojis = [
    { rank: 1, name: "Tears of Joy", symbol: "😂", file: "laughingemoji.jpg", type: "sphere", desc: "The emoji everyone reaches for when something is genuinely hilarious. Perfect for those moments when you just can't stop laughing." },
    { rank: 2, name: "Red Heart", symbol: "❤️", file: "Redheart emoji.jpg", type: "heart", desc: "A timeless symbol of love, care, and appreciation. Simple, heartfelt, and understood everywhere." },
    { rank: 3, name: "Heart Eyes", symbol: "😍", file: "Smiling face with heart eyes.jpg", type: "sphere", desc: "Used when you absolutely love what you're seeing. From people to food to your favorite things, it says it all." },
    { rank: 4, name: "Loudly Crying", symbol: "😭", file: "Loudly crying face emoji.jpg", type: "sphere", desc: "The go-to emoji for overwhelming emotions—whether you're truly sad or laughing so hard it brings tears." },
    { rank: 5, name: "Blowing a Kiss", symbol: "😘", file: "Face blowing a kiss emoji.jpg", type: "sphere", desc: "A sweet way to send love, affection, or a playful goodbye. Small gesture, warm feeling." }
];

const emojiMeshes = [];
const spacing = 9.5;
const startX = -((emojis.length - 1) * spacing) / 2;

emojis.forEach((item, idx) => {
    let group = new THREE.Group();
    group.position.set(startX + idx * spacing, 0, 0);

    let mesh;

    if (item.type === 'heart') {
        let geo = getHeartGeo();
        let mat = new THREE.MeshPhysicalMaterial({
            color: 0xff052b,
            roughness: 0.18,
            metalness: 0.1,
            clearcoat: 0.6,
            clearcoatRoughness: 0.1
        });
        mesh = new THREE.Mesh(geo, mat);
    } else {
        let geo = new THREE.SphereGeometry(3.2, 64, 64);
        let mat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 0, specular: 0x000000 });
        mesh = new THREE.Mesh(geo, mat);

        // load sphere texture inline
        let img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
            let cvs = document.createElement('canvas');
            cvs.width = 2048;
            cvs.height = 1024;
            let ctx = cvs.getContext('2d');
            ctx.fillStyle = '#ffcc00';
            ctx.fillRect(0, 0, 2048, 1024);
            ctx.drawImage(img, (2048 - 920) / 2, (1024 - 920) / 2, 920, 920);

            let tex = new THREE.CanvasTexture(cvs);
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.needsUpdate = true;
        };
        img.src = `textures/${item.file}`;
    }

    group.add(mesh);
    mesh.userData = {...item, index: idx };
    emojiMeshes.push(mesh);

    let div = document.createElement('div');
    div.className = 'emoji-label';
    div.innerHTML = `<strong>#${item.rank}</strong> ${item.name}`;

    let label = new CSS2DObject(div);
    label.position.set(0, -4.8, 0);
    group.add(label);

    scene.add(group);
});

// UI
const infoCard = document.getElementById('info-card');
const closeBtn = document.getElementById('close-btn');
if (closeBtn) {
    closeBtn.onclick = () => infoCard.classList.add('hidden');
}

// raycaster / click
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('click', (e) => {
    if (e.target.closest('#info-card') || e.target.closest('.header-overlay')) return;

    let rect = container.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    let hits = raycaster.intersectObjects(emojiMeshes);

    if (hits.length > 0) {
        let cur = hits[0].object.userData;
        document.getElementById('emoji-rank').textContent = `#${cur.rank}`;
        document.getElementById('emoji-name').textContent = `${cur.symbol} ${cur.name}`;
        document.getElementById('emoji-desc').textContent = cur.desc;
        infoCard.classList.remove('hidden');
    }
});

function animate() {
    requestAnimationFrame(animate);

    for (let m of emojiMeshes) m.rotation.y += 0.006;

    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -25, 25);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, -8, 8);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -5, 5);

    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    let w = container.clientWidth;
    let h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    labelRenderer.setSize(w, h);
});