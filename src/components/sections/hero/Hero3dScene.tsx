"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Central 3D Brand Mark Component
function BrandMark3D() {
  const meshRef = useRef<THREE.Group>(null);

  // Extrude a sleek geometric 3D "M" brand mark shape
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    // M shape definition centered
    shape.moveTo(-1.2, -1.0);
    shape.lineTo(-1.2, 1.0);
    shape.lineTo(-0.6, 1.0);
    shape.lineTo(0.0, 0.0);
    shape.lineTo(0.6, 1.0);
    shape.lineTo(1.2, 1.0);
    shape.lineTo(1.2, -1.0);
    shape.lineTo(0.7, -1.0);
    shape.lineTo(0.7, 0.3);
    shape.lineTo(0.0, -0.6);
    shape.lineTo(-0.7, 0.3);
    shape.lineTo(-0.7, -1.0);
    shape.closePath();

    const extrudeSettings = {
      depth: 0.35,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.25,
      metalness: 0.85,
    });
  }, []);

  const wireMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.12;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      <mesh geometry={geometry} material={material} />
      <mesh geometry={geometry} material={wireMaterial} scale={[1.005, 1.005, 1.005]} />
    </group>
  );
}

// Canvas-generated monochrome mockup texture helper
function createMockupTexture(title: string, tag: string, desc: string, isDark = true) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background
  ctx.fillStyle = isDark ? "#111111" : "#dadada";
  ctx.fillRect(0, 0, 512, 340);

  // Border
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.25)" : "rgba(17,17,17,0.3)";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 336);

  // Browser Header Bar
  ctx.fillStyle = isDark ? "#1c1c1c" : "#c6c6c6";
  ctx.fillRect(0, 0, 512, 40);
  ctx.fillStyle = isDark ? "#ffffff" : "#111111";
  ctx.beginPath();
  ctx.arc(20, 20, 5, 0, Math.PI * 2);
  ctx.arc(36, 20, 5, 0, Math.PI * 2);
  ctx.arc(52, 20, 5, 0, Math.PI * 2);
  ctx.fill();

  // URL pill
  ctx.fillStyle = isDark ? "#262626" : "#ffffff";
  ctx.roundRect?.(100, 8, 312, 24, 6);
  ctx.fill();

  ctx.fillStyle = isDark ? "#888888" : "#555555";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("meclin.store / " + title.toLowerCase().replace(/\s+/g, ""), 256, 24);

  // Tag Badge
  ctx.fillStyle = isDark ? "#ffffff" : "#111111";
  ctx.roundRect?.(40, 75, 140, 26, 13);
  ctx.fill();
  ctx.fillStyle = isDark ? "#111111" : "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(tag.toUpperCase(), 54, 92);

  // Title
  ctx.fillStyle = isDark ? "#ffffff" : "#111111";
  ctx.font = "900 32px Archivo, sans-serif";
  ctx.fillText(title, 40, 145);

  // Subtitle / Description
  ctx.fillStyle = isDark ? "#aaaaaa" : "#444444";
  ctx.font = "14px Inter Tight, sans-serif";
  ctx.fillText(desc, 40, 180);

  // Mockup UI Grid elements
  ctx.fillStyle = isDark ? "#262626" : "#ffffff";
  ctx.roundRect?.(40, 210, 200, 80, 8);
  ctx.roundRect?.(260, 210, 212, 80, 8);
  ctx.fill();

  ctx.fillStyle = isDark ? "#ffffff" : "#111111";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("Explore Menu →", 60, 255);
  ctx.fillText("Reserve Table", 280, 255);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Cluster of orbiting mockup panels
function FloatingMockupPanels() {
  const groupRef = useRef<THREE.Group>(null);

  const panelsData = useMemo(() => {
    return [
      {
        title: "Saffron Table",
        tag: "Restaurant • Dubai",
        desc: "Interactive Digital Menu & Direct Reservations",
        pos: [-2.6, 1.1, 0.4] as [number, number, number],
        rot: [0.1, 0.35, -0.05] as [number, number, number],
        isDark: true,
      },
      {
        title: "Daybreak Coffee",
        tag: "Café Roastery",
        desc: "Specialty Cold Brew & 1-Tap WhatsApp Ordering",
        pos: [2.6, -0.9, 0.6] as [number, number, number],
        rot: [-0.15, -0.4, 0.08] as [number, number, number],
        isDark: false,
      },
      {
        title: "Palm Clinic",
        tag: "Medical • Jumeirah",
        desc: "Instant Patient Consult & Appointment Scheduling",
        pos: [2.3, 1.4, -0.6] as [number, number, number],
        rot: [0.2, -0.25, -0.04] as [number, number, number],
        isDark: true,
      },
      {
        title: "Studio Noor",
        tag: "Salon • D3 Dubai",
        desc: "Luxury Beauty Services & Instant Booking System",
        pos: [-2.4, -1.3, -0.5] as [number, number, number],
        rot: [-0.1, 0.3, 0.06] as [number, number, number],
        isDark: false,
      },
    ];
  }, []);

  const textures = useMemo(() => {
    return panelsData.map((p) => createMockupTexture(p.title, p.tag, p.desc, p.isDark));
  }, [panelsData]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = -state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {panelsData.map((panel, idx) => (
        <group key={panel.title} position={panel.pos} rotation={panel.rot}>
          <mesh>
            <planeGeometry args={[2.5, 1.66]} />
            <meshStandardMaterial map={textures[idx]} roughness={0.3} metalness={0.1} />
          </mesh>

          {/* Wireframe border backplate for depth */}
          <mesh position={[0, 0, -0.02]}>
            <planeGeometry args={[2.56, 1.72]} />
            <meshBasicMaterial color={0x000000} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SceneContent() {
  const sceneGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (sceneGroup.current) {
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      sceneGroup.current.rotation.y = THREE.MathUtils.lerp(sceneGroup.current.rotation.y, mouseX, 0.05);
      sceneGroup.current.rotation.x = THREE.MathUtils.lerp(sceneGroup.current.rotation.x, -mouseY, 0.05);
    }
  });

  return (
    <group ref={sceneGroup}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2.0} color="#ffffff" castShadow />
      <directionalLight position={[-5, -4, -5]} intensity={0.6} color="#888888" />
      <pointLight position={[0, 0, 3]} intensity={1.5} color="#ffffff" />

      {/* Central 3D Brand Mark */}
      <BrandMark3D />

      {/* Orbiting Mockup Panels */}
      <FloatingMockupPanels />
    </group>
  );
}

export default function Hero3dScene() {
  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] rounded-2xl overflow-hidden border border-black/15 bg-[#c8c8c8] shadow-inner">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <SceneContent />
      </Canvas>
      <div className="absolute bottom-3 left-4 text-[10px] tracking-widest font-mono text-[#333333] uppercase select-none pointer-events-none z-10 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-black animate-pulse inline-block" />
        <span>MECLIN WebGL 3D Interactive Stage</span>
      </div>
    </div>
  );
}
