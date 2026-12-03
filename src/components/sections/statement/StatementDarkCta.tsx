"use client";

import { useRef, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useKitMotion } from "@/components/kit/kitMotion";
import { openCalModal } from "@/utils/cal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

function ExtrudedWordmarkMesh() {
  const groupRef = useRef<THREE.Group>(null);

  // Extrude M-E-C-L-I-N 3D block letters
  const letterGeometries = useMemo(() => {
    const letters = ["M", "E", "C", "L", "I", "N"];
    const geoms: THREE.BufferGeometry[] = [];

    letters.forEach((char) => {
      const shape = new THREE.Shape();
      if (char === "M") {
        shape.moveTo(-0.6, -0.6); shape.lineTo(-0.6, 0.6); shape.lineTo(-0.3, 0.6); shape.lineTo(0, 0); shape.lineTo(0.3, 0.6); shape.lineTo(0.6, 0.6); shape.lineTo(0.6, -0.6); shape.lineTo(0.35, -0.6); shape.lineTo(0.35, 0.15); shape.lineTo(0, -0.35); shape.lineTo(-0.35, 0.15); shape.lineTo(-0.35, -0.6);
      } else if (char === "E") {
        shape.moveTo(-0.45, -0.6); shape.lineTo(-0.45, 0.6); shape.lineTo(0.45, 0.6); shape.lineTo(0.45, 0.35); shape.lineTo(-0.2, 0.35); shape.lineTo(-0.2, 0.1); shape.lineTo(0.35, 0.1); shape.lineTo(0.35, -0.1); shape.lineTo(-0.2, -0.1); shape.lineTo(-0.2, -0.35); shape.lineTo(0.45, -0.35); shape.lineTo(0.45, -0.6);
      } else if (char === "C") {
        shape.moveTo(0.45, 0.35); shape.lineTo(0.45, 0.6); shape.lineTo(-0.45, 0.6); shape.lineTo(-0.45, -0.6); shape.lineTo(0.45, -0.6); shape.lineTo(0.45, -0.35); shape.lineTo(-0.2, -0.35); shape.lineTo(-0.2, 0.35);
      } else if (char === "L") {
        shape.moveTo(-0.45, -0.6); shape.lineTo(-0.45, 0.6); shape.lineTo(-0.2, 0.6); shape.lineTo(-0.2, -0.35); shape.lineTo(0.45, -0.35); shape.lineTo(0.45, -0.6);
      } else if (char === "I") {
        shape.moveTo(-0.15, -0.6); shape.lineTo(-0.15, 0.6); shape.lineTo(0.15, 0.6); shape.lineTo(0.15, -0.6);
      } else { // N
        shape.moveTo(-0.45, -0.6); shape.lineTo(-0.45, 0.6); shape.lineTo(-0.2, 0.6); shape.lineTo(0.2, -0.1); shape.lineTo(0.2, 0.6); shape.lineTo(0.45, 0.6); shape.lineTo(0.45, -0.6); shape.lineTo(0.2, -0.6); shape.lineTo(-0.2, 0.1); shape.lineTo(-0.2, -0.6);
      }
      shape.closePath();

      const extrudeSettings = { depth: 0.25, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.03, bevelThickness: 0.03 };
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();
      geoms.push(geom);
    });

    return geoms;
  }, []);

  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.2, metalness: 0.9 }), []);
  const edgeMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.25 }), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
    }
  });

  const positions = [-2.8, -1.7, -0.7, 0.2, 1.0, 2.0];

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {letterGeometries.map((geom, idx) => (
        <group key={idx} position={[positions[idx], 0, 0]}>
          <mesh geometry={geom} material={material} />
          <mesh geometry={geom} material={edgeMaterial} scale={[1.01, 1.01, 1.01]} />
        </group>
      ))}
    </group>
  );
}

type Cta = { text: string; href?: string };

type StatementDarkCtaProps = {
  label?: string;
  title?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  ariaLabel?: string;
  className?: string;
};

const StatementDarkCta = ({
  label = "Ready to start?",
  title = "Make it easy for customers to choose you.",
  primaryButton = { text: "Book a Free 15-Min Call ↗", href: "#contact-arch-window" },
  secondaryButton = { text: "Explore the Demos →", href: "#interactive-portfolio" },
  ariaLabel,
  className,
}: StatementDarkCtaProps) => {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  return (
    <section
      ref={section}
      id="final-cta"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-[#000000] text-[#f4f4f4] border-b border-white/20 overflow-hidden min-h-screen flex flex-col items-center justify-center py-20 lg:py-28", className)}
    >
      {/* 3D Extruded MECLIN Canvas Centerpiece */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} />
          <pointLight position={[-5, -5, -2]} intensity={0.5} />
          <ExtrudedWordmarkMesh />
        </Canvas>
      </div>

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <motion.p
            initial={reduce ? false : hidden}
            whileInView={shown}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-8"
          >
            <span>● {label}</span>
          </motion.p>
        )}

        <h2
          aria-label={title}
          className="font-archivo text-4xl sm:text-6xl lg:text-8xl font-black uppercase tracking-tight text-[#f4f4f4] leading-[0.92] max-w-5xl mb-8"
        >
          {title}
        </h2>

        {/* Extruded Wordmark Display fallback */}
        <div className="mb-10 font-archivo text-6xl sm:text-8xl lg:text-[140px] font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#888888] to-[#111111] select-none drop-shadow-[0_10px_20px_rgba(255,255,255,0.1)]">
          MECLIN
        </div>

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : hidden}
            whileInView={shown}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            {primaryButton && (
              <button
                type="button"
                onClick={() => openCalModal()}
                data-cal-link="mouad-el-ismaili-dvkxhh/secret"
                data-cal-namespace="secret"
                className="bg-[#f4f4f4] hover:bg-white text-[#111111] py-4 px-8 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-xl hover:scale-105 cursor-pointer"
              >
                <span>{primaryButton.text}</span>
              </button>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href ?? "#"} className="bg-transparent hover:bg-white/10 text-[#f4f4f4] border border-white/30 py-4 px-8 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all">
                <span>{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default StatementDarkCta;
