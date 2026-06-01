import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Subtle 3D industrial machine rotating in the hero background.
 * Stylized valve/compressor: central body, flanges, gears, pipes.
 */

function Gear({
  radius = 1,
  teeth = 14,
  thickness = 0.18,
  color = "#5b8cff",
}: {
  radius?: number;
  teeth?: number;
  thickness?: number;
  color?: string;
}) {
  const geom = useMemo(() => {
    const shape = new THREE.Shape();
    const inner = radius * 0.92;
    const outer = radius;
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? outer : inner;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0, radius * 0.25, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 2,
      curveSegments: 24,
    });
  }, [radius, teeth, thickness]);

  return (
    <mesh geometry={geom} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={0.85}
        roughness={0.35}
      />
    </mesh>
  );
}

function Machine() {
  const group = useRef<THREE.Group>(null);
  const gearA = useRef<THREE.Group>(null);
  const gearB = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.18;
    if (gearA.current) gearA.current.rotation.z += dt * 0.6;
    if (gearB.current) gearB.current.rotation.z -= dt * 0.85;
  });

  return (
    <group ref={group} rotation={[0.3, 0, 0]}>
      {/* central valve body */}
      <mesh>
        <cylinderGeometry args={[0.85, 0.85, 1.6, 48]} />
        <meshStandardMaterial color="#2c4a8a" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* end flanges */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, s * 0.95, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.18, 48]} />
          <meshStandardMaterial color="#3d63b3" metalness={0.85} roughness={0.35} />
        </mesh>
      ))}

      {/* bolt ring */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.95, 1.05, Math.sin(a) * 0.95]}>
            <cylinderGeometry args={[0.05, 0.05, 0.08, 8]} />
            <meshStandardMaterial color="#9bb0d4" metalness={0.95} roughness={0.25} />
          </mesh>
        );
      })}

      {/* horizontal pipes */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[1.4, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 1.6, 32]} />
        <meshStandardMaterial color="#3d63b3" metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-1.4, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 1.6, 32]} />
        <meshStandardMaterial color="#3d63b3" metalness={0.85} roughness={0.35} />
      </mesh>

      {/* top stem + handwheel */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.7, 16]} />
        <meshStandardMaterial color="#9bb0d4" metalness={0.9} roughness={0.3} />
      </mesh>
      <group position={[0, 1.85, 0]} rotation={[Math.PI / 2, 0, 0]} ref={gearA}>
        <Gear radius={0.7} teeth={16} thickness={0.12} color="#5b8cff" />
      </group>

      {/* side gear */}
      <group position={[1.7, 0.4, 0.8]} rotation={[0, 0, 0]} ref={gearB}>
        <Gear radius={0.55} teeth={14} thickness={0.14} color="#7a9eff" />
      </group>

      {/* gauge dial */}
      <mesh position={[-1.4, 0.5, 0.6]} rotation={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.08, 32]} />
        <meshStandardMaterial color="#d6e0f5" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function MotionBackground({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* faint blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />

      {/* 3D machine — low opacity so it sits behind content */}
      <div className="absolute inset-0 opacity-[0.35]">
        <Canvas
          camera={{ position: [0, 0, 6.5], fov: 40 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 6, 5]} intensity={1.1} />
          <directionalLight position={[-5, -3, -2]} intensity={0.4} color="#7aa2ff" />
          <Suspense fallback={null}>
            <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
              <group position={[1.6, 0, 0]} scale={1.05}>
                <Machine />
              </group>
            </Float>
          </Suspense>
        </Canvas>
      </div>

      {/* soft fade to keep text legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
    </div>
  );
}
