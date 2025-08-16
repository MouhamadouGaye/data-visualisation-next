// // components/PhoneScreen3D.tsx
// "use client";
// import React, { useRef, useEffect } from "react";
// import * as THREE from "three";

// const PhoneScreen3D: React.FC = () => {
//   const mountRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     // Scene
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0xffffff);

//     // Camera: perspective view (adjust FOV for a more dramatic perspective)
//     const camera = new THREE.PerspectiveCamera(
//       60,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(0, 3, 5); // Position the camera a bit higher

//     // Renderer
//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     if (mountRef.current) {
//       mountRef.current.appendChild(renderer.domElement);
//     }

//     // Lights
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
//     scene.add(ambientLight);

//     const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
//     directionalLight.position.set(10, 10, 10).normalize();
//     scene.add(directionalLight);

//     // Material for Phone Screens
//     const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });

//     // Create two phone screen geometries
//     const phoneScreenGeometry = new THREE.BoxGeometry(1.3, 2.6, 0.1); // Aspect ratio 130%

//     // Phone Screen 1 (Top-left)
//     const phoneScreen1 = new THREE.Mesh(phoneScreenGeometry, screenMaterial);
//     phoneScreen1.position.set(-2, 2, 0); // Top-left corner (relative to the camera)
//     phoneScreen1.rotation.y = 0.3; // Slight rotation for perspective effect
//     scene.add(phoneScreen1);

//     // Phone Screen 2 (Top-right)
//     const phoneScreen2 = new THREE.Mesh(phoneScreenGeometry, screenMaterial);
//     phoneScreen2.position.set(2, 2, 0); // Top-right corner (relative to the camera)
//     phoneScreen2.rotation.y = -0.3; // Slight rotation for perspective effect
//     scene.add(phoneScreen2);

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);

//       // No rotation, making them static

//       renderer.render(scene, camera);
//     };
//     animate();

//     // Cleanup when the component unmounts
//     return () => {
//       if (mountRef.current) {
//         mountRef.current.removeChild(renderer.domElement);
//       }
//     };
//   }, []);

//   return <div ref={mountRef} style={{ width: "100%", height: "70vh" }} />;
// };

// export default PhoneScreen3D;
// ABOVE THE STATICPHONE 3D

"use client";
import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const PhoneScreen3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    // Camera: perspective view (adjust FOV for a more dramatic perspective)
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 5); // Position the camera a bit higher

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 10).normalize();
    scene.add(directionalLight);

    // TextureLoader to load phone screen textures
    const textureLoader = new THREE.TextureLoader();

    // Load your image texture
    const screenTexture1 = textureLoader.load("/images/imagesta.jpg"); // Replace with the correct path to your image
    const screenTexture2 = textureLoader.load("/images/imagesta.jpg"); // Replace with the correct path to your image

    // Create materials using the textures
    const screenMaterial1 = new THREE.MeshBasicMaterial({
      map: screenTexture1,
    });
    const screenMaterial2 = new THREE.MeshBasicMaterial({
      map: screenTexture2,
    });

    // Create two phone screen geometries
    const phoneScreenGeometry = new THREE.BoxGeometry(1.3, 2.6, 0.1); // Aspect ratio 130%

    // Phone Screen 1 (Top-left)
    const phoneScreen1 = new THREE.Mesh(phoneScreenGeometry, screenMaterial1);
    phoneScreen1.position.set(-2, 2, 0); // Top-left corner (relative to the camera)
    phoneScreen1.rotation.y = 0.3; // Slight rotation for perspective effect
    scene.add(phoneScreen1);

    // Phone Screen 2 (Top-right)
    const phoneScreen2 = new THREE.Mesh(phoneScreenGeometry, screenMaterial2);
    phoneScreen2.position.set(2, 2, 0); // Top-right corner (relative to the camera)
    phoneScreen2.rotation.y = -0.3; // Slight rotation for perspective effect
    scene.add(phoneScreen2);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // No rotation, making them static

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup when the component unmounts
    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100vh" }} />;
};

export default PhoneScreen3D;
