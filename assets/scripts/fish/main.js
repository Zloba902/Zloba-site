
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const scene = new THREE.Scene();
//scene.background = new THREE.Color("#5d97c4");

const camera = new THREE.PerspectiveCamera(
    50, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(0, 0, 10);

const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas,alpha:true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.setSize(window.innerWidth, window.innerHeight);


scene.add(new THREE.HemisphereLight(0xffffff, 0x34506b, 2));

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 3, 3);
scene.add(light);


let target;
let fish;

const bounds = {
    xMin: -4, xMax: 4,
    yMin: -4, yMax: 4,
    zMin: -2, zMax: 4 
};

function randomPoint() {
    return new THREE.Vector3(
        THREE.MathUtils.randFloat(bounds.xMin, bounds.xMax),
        THREE.MathUtils.randFloat(bounds.yMin, bounds.yMax),
        THREE.MathUtils.randFloat(bounds.zMin, bounds.zMax)
    );
}


const geometry = new THREE.BoxGeometry(bounds.xMax - bounds.xMin, bounds.yMax - bounds.yMin , bounds.zMax - bounds.zMin);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.2 });
const cube = new THREE.Mesh(geometry, material);
//scene.add(cube);



const loader = new GLTFLoader();
loader.load("/shrines/fish-shrine/models/whale_shark_export_1m.glb", (gltf) => {
    fish = gltf.scene;
    //fish.rotation.y = 90;


    target = randomPoint()
    console.log(target)
    scene.add(gltf.scene);
});



const clock = new THREE.Clock();



function animate() {


    const dt = Math.min(clock.getDelta(), 0.05);
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
    if (fish) {
        const direction = target.clone().sub(fish.position)
        if (direction.length() < 0.15) {
            target = randomPoint();
        } else {
            direction.normalize();
            fish.position.addScaledVector(direction, 0.5 * dt)

            fish.lookAt(target); // поворачивается к цели
            // camera.lookAt(fish.position);
        }

        // fish.position.x = (performance.now() * 0.001) * 1.5

    }
}
animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    console.log()
});