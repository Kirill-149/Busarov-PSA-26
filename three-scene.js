function initThreeScene() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);

    const mic = new THREE.Group();

    const headGeo = new THREE.SphereGeometry(0.9, 32, 32);
    const headMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.8 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.4;
    mic.add(head);

    const handleGeo = new THREE.CylinderGeometry(0.28, 0.28, 2.6, 32);
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, metalness: 0.7 });
    const handle = new THREE.Mesh(handleGeo, handleMat);
    handle.position.y = -0.7;
    mic.add(handle);

    const collarGeo = new THREE.TorusGeometry(0.32, 0.07, 16, 64);
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xfe2c55, metalness: 0.8, roughness: 0.2 });
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.position.y = 0.4;
    collar.rotation.x = Math.PI / 2;
    mic.add(collar);

    mic.position.x = 2.5;

    scene.add(mic);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const key = new THREE.PointLight(0xffffff, 2, 20);
    key.position.set(5, 5, 5);
    scene.add(key);

    const fill = new THREE.PointLight(0xfe2c55, 1.5, 20);
    fill.position.set(-4, -2, 3);
    scene.add(fill);

    let isDragging = false;
    let previousMouse = { x: 0, y: 0 };
    let rotationVelocity = { x: 0, y: 0 };
    let autoRotate = true;

    canvas.style.pointerEvents = 'auto';
    canvas.style.cursor = 'grab';

    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        autoRotate = false;
        previousMouse = { x: e.clientX, y: e.clientY };
        canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - previousMouse.x;
        const dy = e.clientY - previousMouse.y;

        rotationVelocity.y = dx * 0.01;
        rotationVelocity.x = dy * 0.01;

        mic.rotation.y += rotationVelocity.y;
        mic.rotation.x += rotationVelocity.x;
        mic.rotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, mic.rotation.x));

        previousMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        canvas.style.cursor = 'grab';
    });

    function animate() {
        requestAnimationFrame(animate);

        if (!isDragging) {
            if (autoRotate) {
                mic.rotation.y += 0.005;
            } else {
                rotationVelocity.x *= 0.92;
                rotationVelocity.y *= 0.92;
                mic.rotation.y += rotationVelocity.y;
                mic.rotation.x += rotationVelocity.x;
                mic.rotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, mic.rotation.x));
            }
        }

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}

document.addEventListener('DOMContentLoaded', initThreeScene);
