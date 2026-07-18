'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  ContactShadows,
  Html,
  useProgress,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';

/**
 * HeroScene — a cinematic React Three Fiber scene for the hero.
 *
 * The centrepiece is a procedurally-built lounge chair (no external GLB required
 * for the foundation). To swap in a real G-WASCO product model later, replace
 * <Chair /> with:
 *   <useGLTF path="/models/chair.glb" />  (see comment in Chair component)
 *
 * Features: studio lighting, soft contact shadows, slow rotation, mouse parallax,
 * floating dust particles, and a luxury dark environment.
 */

/* ------------------------------------------------------------------ */
/*  Loader                                                            */
/* ------------------------------------------------------------------ */
function SceneLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-px w-24 overflow-hidden bg-white/10">
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[0.6rem] uppercase tracking-luxury text-white/50">
          Loading scene
        </span>
      </div>
    </Html>
  );
}

/* ------------------------------------------------------------------ */
/*  Lounge Chair — procedural, built from primitives                 */
/* ------------------------------------------------------------------ */
function LoungeChair() {
  const group = useRef<THREE.Group>(null);

  const { scene } = useGLTF('/models/chair.glb');

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={group}>
      <primitive
        object={scene}
        scale={1.4}
        position={[0, 0, 0]}
      />
    </group>
  );
}
  
  /* -----------------------------------------------------------------*
   *  To use a real G-WASCO GLB model instead of the procedural chair:
   *  1. Drop the .glb into  public/models/
   *  2. Replace the JSX above with:
   *      const { scene } = useGLTF('/models/chair.glb')
   *      return <primitive object={scene} />
   *  3. Optionally preload with useGLTF.preload('/models/chair.glb')
   *-----------------------------------------------------------------*/


  useGLTF.preload('/models/chair.glb');
/* ------------------------------------------------------------------ */
/*  Mouse parallax rig — gentle camera drift toward cursor            */
/* ------------------------------------------------------------------ */
function HeroRig({ children }: { children: React.ReactNode }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    const targetX = pointer.x * 0.6;
    const targetY = 2.2 + pointer.y * 0.3;
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0.6, 0);
  });
  return <>{children}</>;
}

/* ------------------------------------------------------------------ */
/*  Floating dust particles                                            */
/* ------------------------------------------------------------------ */
function DustParticles({ count = 120 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = Math.random() * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.02;
    points.current.position.y = Math.sin(t * 0.2) * 0.1;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#C9A45D"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/*  Public component                                                   */
/* ------------------------------------------------------------------ */
export function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 2.2, 4.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={<SceneLoader />}>
        <HeroRig>
          {/* Studio key + fill + rim */}
          <ambientLight intensity={0.35} />
          <directionalLight
            position={[4, 6, 4]}
            intensity={2.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />
          <directionalLight position={[-5, 3, -2]} intensity={0.6} color="#C9A45D" />
          <spotLight position={[0, 8, 0]} angle={0.5} penumbra={1} intensity={1.2} color="#ffffff" />

          <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
            <LoungeChair />
          </Float>

          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.55}
            scale={6}
            blur={2.4}
            far={4}
            color="#000000"
          />

          <DustParticles />

          {/* Luxury HDRI environment for realistic reflections */}
          <Environment preset="warehouse" />
        </HeroRig>
      </Suspense>
    </Canvas>
  );
}
