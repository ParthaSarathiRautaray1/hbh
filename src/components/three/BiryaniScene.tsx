import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { Handi } from './Handi';
import { Steam } from './Steam';
import { Particles } from './Particles';

/**
 * Camera rig that eases toward the pointer for a subtle parallax / "alive"
 * feel without disorienting the viewer.
 */
function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame(() => {
    target.current.set(pointer.x * 0.8, 0.4 + pointer.y * 0.4, 6.2);
    camera.position.lerp(target.current, 0.04);
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

interface BiryaniSceneProps {
  /** Disable the heavier passes for reduced-motion / low-power. */
  reducedMotion?: boolean;
  /**
   * When false, the render loop is halted (`frameloop="never"`) so the scene
   * stops consuming GPU/CPU once the hero scrolls out of view — this keeps the
   * rest of the page scrolling smoothly.
   */
  active?: boolean;
}

/**
 * The full WebGL hero scene: a floating copper handi with saffron rice,
 * rising steam, drifting golden spice motes, cinematic lighting, and a
 * procedural (asset-free) environment map for realistic metal reflections.
 */
export function BiryaniScene({ reducedMotion = false, active = true }: BiryaniSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 6.2], fov: 42 }}
      dpr={[1, 1.8]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="absolute! inset-0"
    >
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 7, 14]} />

      {/* Cinematic key + warm rim lighting */}
      <ambientLight intensity={0.25} />
      <spotLight
        position={[4, 6, 5]}
        angle={0.4}
        penumbra={1}
        intensity={2.2}
        color="#fff2d6"
        castShadow
      />
      <pointLight position={[-5, -1, 2]} intensity={1.4} color="#e8821e" />
      <pointLight position={[0, -2, 4]} intensity={0.8} color="#d4af37" />

      <Suspense fallback={null}>
        <Float
          speed={reducedMotion ? 0 : 1.2}
          rotationIntensity={reducedMotion ? 0 : 0.25}
          floatIntensity={reducedMotion ? 0 : 0.5}
        >
          <Handi />
        </Float>

        {!reducedMotion && <Steam />}
        <Particles />

        {/* Procedural environment map built from Lightformers — no external
            HDR file needed, so metals reflect believably while staying free. */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 4, 4]} scale={[6, 6, 1]} color="#ffd98a" />
          <Lightformer intensity={1.2} position={[-4, 1, 2]} scale={[3, 6, 1]} color="#e8821e" />
          <Lightformer intensity={1} position={[4, -1, 2]} scale={[3, 6, 1]} color="#d4af37" />
        </Environment>
      </Suspense>

      {!reducedMotion && <CameraRig />}
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}

export default BiryaniScene;
