
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { FISH } from "/assets/scripts/fish/fish_data.js";

const scene = new THREE.Scene();
//scene.background = new THREE.Color("#5d97c4");

const camera = new THREE.PerspectiveCamera(
    50, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(0, 0, 9);

const raycater = new THREE.Raycaster();
const point = new THREE.Vector2();

const canvas = document.querySelector('canvas');





const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

scene.add(new THREE.HemisphereLight(0xffffff, 0x34506b, 2));

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 3, 3);
scene.add(light);



const bounds = {
    xMin: -6.5, xMax: 6.5,
    yMin: -8, yMax: 3.5,
    zMin: -1, zMax: 2
};

function randomPoint() {
    return new THREE.Vector3(
        THREE.MathUtils.randFloat(bounds.xMin, bounds.xMax),
        THREE.MathUtils.randFloat(bounds.yMin, bounds.yMax),
        THREE.MathUtils.randFloat(bounds.zMin, bounds.zMax)
    );
}


const box = new THREE.Box3(
    new THREE.Vector3(bounds.xMin, bounds.yMin, bounds.zMin),
    new THREE.Vector3(bounds.xMax, bounds.yMax, bounds.zMax)
);
//scene.add(new THREE.Box3Helper(box, 0xffff00));


const loader = new GLTFLoader();


const templates = {};
const fishes = [];
const fishObj = [];




for (const species of FISH) {
    loader.load(species.model, (gltf) => {
        templates[species.id] = gltf.scene;

        const count = species.count;
        for (let i = 0; i < count; i++) {
            loadModel(species, gltf.scene)

        }
    });
}


function loadModel(species, template) {
    const obj = template.clone(true);
    obj.scale.setScalar(species.scale);
    obj.position.copy(randomPoint());
    obj.userData.fishId = species.id;
    scene.add(obj);

    fishes.push({

        obj,
        target: randomPoint(),
        speed: species.speed
    })

    fishObj.push(obj)

}

const panel = document.getElementById('box-info')
const header = document.getElementById('name')
const text = document.getElementById('text')
let selectedFish = null
let selectVector = new THREE.Vector3()

canvas.addEventListener('pointerdown', (event) => {

    let fishId



    console.log(event.clientX, event.clientY)

    let normalX = event.clientX / window.innerWidth * 2 - 1
    let normalY = -(event.clientY / window.innerHeight * 2 - 1)

    point.x = normalX
    point.y = normalY
    raycater.setFromCamera(point, camera)

    //  const fishMeshes = fishes.map(fish => fish.obg)

    const hits = raycater.intersectObjects(fishObj, true)
    //console.log(hits)

    if (hits.length === 0) {
        panel.classList.add('hide')
        selectedFish = null
        return
    }

    let current = hits[0].object

    while (current.parent && !current.userData.fishId) {
        current = current.parent;
    } if (current.userData.fishId) {
        selectedFish = current
        fishId = current.userData.fishId

       //console.log(current)
        
        

        panel.classList.remove('hide')

        
        
        let left = panel.offsetWidth;
        let top = panel.offsetHeight;

        let x = event.clientX + 24;   
        let y = event.clientY - top - 24;

         x = Math.max(12, Math.min(x, window.innerWidth - left - 12));
         y = Math.max(12, Math.min(y, window.innerHeight - top - 12));
        
        console.log(x, y)
        
        panel.style.left = x + "px"
        panel.style.top = y + "px"


        const fishdata = FISH.find((item) => item.id == fishId)

        header.textContent = fishdata.name
        text.innerHTML = fishdata.text
    }
})





function updateCameraByScroll() {
    const dno = document.documentElement.scrollHeight - window.innerHeight
    const progressY = dno > 0
        ? THREE.MathUtils.clamp(window.scrollY / dno, 0, 1)
        : 0

    camera.position.y = progressY * (bounds.yMin + 4.2)
}

window.addEventListener('scroll', updateCameraByScroll);
updateCameraByScroll();

// Кнопка разворачивания страницы, когда она открыта внутри iframe сайта
const fullscreenBtn = document.getElementById('fullscreen-btn');
let isFrameFullscreen = false;

if (fullscreenBtn && window.self !== window.top) {
    fullscreenBtn.hidden = false;

    fullscreenBtn.addEventListener('click', () => {
        isFrameFullscreen = !isFrameFullscreen;
        fullscreenBtn.textContent = isFrameFullscreen ? 'Свернуть' : 'Развернуть';
        window.top.postMessage(
            { type: 'frame-fullscreen', open: isFrameFullscreen },
            window.location.origin
        );
    });

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isFrameFullscreen) {
            isFrameFullscreen = false;
            fullscreenBtn.textContent = 'Развернуть';
            window.top.postMessage(
                { type: 'frame-fullscreen', open: false },
                window.location.origin
            );
        }
    });
}


const clock = new THREE.Clock();



function animate() {

    const dt = Math.min(clock.getDelta(), 0.05);
    requestAnimationFrame(animate);


    for (const f of fishes) {
        const dir = f.target.clone().sub(f.obj.position)
        if (dir.length() < 0.15) {
            f.target = randomPoint();
        } else {
            dir.normalize();
            f.obj.position.addScaledVector(dir, f.speed * dt)
            // gabr.setFromObject(f)

            f.obj.lookAt(f.target); // поворачивается к цели
            //camera.lookAt(fish.position);
        }

        // fish.position.x = (performance.now() * 0.001) * 1.5

    }

    if (selectedFish) {
    selectVector.copy(selectedFish.position)
    camera.updateMatrixWorld()
    selectVector.project(camera)
    
    

    let px = (selectVector.x * 0.5 + 0.5) * window.innerWidth
    let py = (-selectVector.y * 0.5 + 0.5) * window.innerHeight

  
    }

    renderer.render(scene, camera);

}
animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateCameraByScroll();
});