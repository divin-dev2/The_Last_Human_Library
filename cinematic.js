import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
const canvas = document.getElementById("library3D");
const hero = document.getElementById("home");

if (canvas && hero) {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        hero.clientWidth / hero.clientHeight,
        0.1,
        100
    );

    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(hero.clientWidth, hero.clientHeight);

    // Golden particles
    const count = 600;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 13;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: 0xffd477,
        size: 0.045,
        transparent: true,
        opacity: 0.85
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    // Floating 3D golden book
    const book = new THREE.Group();

    const coverMaterial = new THREE.MeshStandardMaterial({
        color: 0x9b6b25,
        metalness: 0.65,
        roughness: 0.35
    });

    const pageMaterial = new THREE.MeshStandardMaterial({
        color: 0xf3e9d2,
        roughness: 0.8
    });

    const cover = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 2, 0.12),
        coverMaterial
    );

    const pages = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 1.9, 0.1),
        pageMaterial
    );

    pages.position.z = 0.08;
    book.add(cover, pages);
    book.position.set(3.2, -0.1, 0);
    book.rotation.set(0.2, -0.4, -0.15);
    book.scale.setScalar(0.65);

    scene.add(book);
    // Create more floating books
const floatingBooks = [book];

const bookPositions = [
    { x: -4.5, y: 1.5, scale: 0.35 },
    { x: 4.8, y: 1.8, scale: 0.45 },
    { x: -3.8, y: -1.8, scale: 0.3 },
    { x: 5.2, y: -1.5, scale: 0.4 }
];

bookPositions.forEach((pos, index) => {
    const extraBook = book.clone(true);

    extraBook.position.set(pos.x, pos.y, -1);
    extraBook.scale.setScalar(pos.scale);

    extraBook.rotation.set(
        0.2 + index * 0.1,
        -0.4,
        -0.15 + index * 0.15
    );

    scene.add(extraBook);
    floatingBooks.push(extraBook);
});

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 2));

    const goldLight = new THREE.PointLight(0xffc45c, 30);
    goldLight.position.set(3, 3, 5);
    scene.add(goldLight);

    // Animation
    function animate() {
        requestAnimationFrame(animate);

        stars.rotation.y += 0.0005;

        // Animate all floating books
floatingBooks.forEach((floatingBook, index) => {
    floatingBook.rotation.y += 0.002 + index * 0.0003;

    floatingBook.position.y +=
        Math.sin(Date.now() * 0.001 + index) * 0.0008;
});

        renderer.render(scene, camera);
    }

    animate();

    // Responsive canvas
    window.addEventListener("resize", () => {
        const width = hero.clientWidth;
        const height = hero.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}

// GSAP cinematic animations
if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

    // Hero text entrance
    gsap.from(".hero-content > *", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out"
    });

    // Explore and story card animations
    gsap.utils.toArray(".category-card, .story-card").forEach(card => {

        gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse"
            }
        });

    });
}