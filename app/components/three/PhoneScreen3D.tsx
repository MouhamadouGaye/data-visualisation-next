// components/PhoneScreen3D.tsx
"use client";
import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const PhoneScreen3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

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

    // Material for Phone Screens
    const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });

    // Create two phone screen geometries
    const phoneScreenGeometry = new THREE.BoxGeometry(1.3, 2.6, 0.1); // Aspect ratio 130% width/height

    // Phone Screen 1
    const phoneScreen1 = new THREE.Mesh(phoneScreenGeometry, screenMaterial);
    phoneScreen1.position.set(-2, 0, 0); // Position the first phone to the left
    scene.add(phoneScreen1);

    // Phone Screen 2
    const phoneScreen2 = new THREE.Mesh(phoneScreenGeometry, screenMaterial);
    phoneScreen2.position.set(2, 0, 0); // Position the second phone to the right
    scene.add(phoneScreen2);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Rotation animation (optional)
      phoneScreen1.rotation.y += 0.01;
      phoneScreen2.rotation.y -= 0.01;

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

  return <div ref={mountRef} style={{ width: "70%", height: "40vh" }}></div>;
};

export default PhoneScreen3D;
