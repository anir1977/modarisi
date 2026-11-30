"use client";

import { useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { SUBJECTS, type SubjectTheme } from "./hero-3d-themes";

const RADIUS = 2.1;
const WHEEL_Y = -2.0;

/** Gentle bobbing + sway so the objects feel alive. */
function Float({ children, offset = 0 }: { children: ReactNode; offset?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!ref.current) return;
    ref.current.position.y = Math.sin(t * 1.1 + offset) * 0.05;
    ref.current.rotation.y = Math.sin(t * 0.45 + offset) * 0.18;
  });
  return <group ref={ref}>{children}</group>;
}

function GraduationCap({ main, accent }: { main: string; accent: string }) {
  return (
    <group>
      {/* board */}
      <mesh position={[0, 0.16, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.15, 0.07, 1.15]} />
        <meshStandardMaterial color={main} roughness={0.4} />
      </mesh>
      {/* head */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.34, 0.38, 0.22, 24]} />
        <meshStandardMaterial color={main} roughness={0.4} />
      </mesh>
      {/* tassel */}
      <mesh position={[0.55, -0.05, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 8]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      <mesh position={[0.55, -0.32, 0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
    </group>
  );
}

function BookStack({ main, accent }: { main: string; accent: string }) {
  return (
    <group>
      <mesh position={[0, -0.22, 0]} rotation={[0, 0.08, 0]}>
        <boxGeometry args={[0.95, 0.17, 0.68]} />
        <meshStandardMaterial color={main} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.04, 0]} rotation={[0, -0.06, 0]}>
        <boxGeometry args={[0.85, 0.17, 0.62]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.14, 0]} rotation={[0, 0.12, 0]}>
        <boxGeometry args={[0.75, 0.17, 0.56]} />
        <meshStandardMaterial color={accent} roughness={0.45} />
      </mesh>
    </group>
  );
}

function Atom({ main, accent }: { main: string; accent: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.55, 0.035, 12, 48]} />
        <meshStandardMaterial color={main} roughness={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, Math.PI / 2, 0]}>
        <torusGeometry args={[0.55, 0.035, 12, 48]} />
        <meshStandardMaterial color={main} roughness={0.35} />
      </mesh>
      <mesh position={[0.55, 0, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
    </group>
  );
}

function Globe({ main, accent }: { main: string; accent: string }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshStandardMaterial color={main} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[0.4, 0, 0.4]}>
        <torusGeometry args={[0.56, 0.03, 12, 48]} />
        <meshStandardMaterial color={accent} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.22, 12]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.06, 24]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
    </group>
  );
}

function SubjectObject({ theme }: { theme: SubjectTheme }) {
  switch (theme.id) {
    case "maths":
      return <BookStack main={theme.object} accent={theme.object2} />;
    case "physique":
      return <Atom main={theme.object} accent={theme.object2} />;
    case "svt":
      return <Globe main={theme.object} accent={theme.object2} />;
    case "philo":
      return <GraduationCap main={theme.object} accent={theme.object2} />;
    default:
      return <BookStack main={theme.object} accent={theme.object2} />;
  }
}

function Wheel({ wheelRef }: { wheelRef: RefObject<THREE.Group | null> }) {
  return (
    <group ref={wheelRef} position={[0, WHEEL_Y, 0]}>
      {SUBJECTS.map((s, i) => {
        const angle = Math.PI / 2 - (i * Math.PI) / 2;
        return (
          <group
            key={s.id}
            position={[Math.cos(angle) * RADIUS, Math.sin(angle) * RADIUS, 0]}
          >
            <Float offset={i * 1.3}>
              <SubjectObject theme={s} />
            </Float>
          </group>
        );
      })}
    </group>
  );
}

export default function Hero3DWheel({
  wheelRef,
}: {
  wheelRef: RefObject<THREE.Group | null>;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 40, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight intensity={1.8} position={[4, 6, 4]} />
      <directionalLight intensity={0.7} position={[-4, -2, -4]} />
      <Wheel wheelRef={wheelRef} />
    </Canvas>
  );
}
