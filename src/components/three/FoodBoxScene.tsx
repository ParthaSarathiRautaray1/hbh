import { Suspense, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { FoodBox } from './FoodBox';
import { Ingredients } from './Ingredients';
import { Particles } from './Particles';

/** Camera rig that eases toward the pointer for a subtle parallax feel. */
function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame(() => {
    target.current.set(pointer.x * 0.6, 0.5 + pointer.y * 0.3, 6.5);
    camera.position.lerp(target.current, 0.04);
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

interface OpenClockProps {
  opened: boolean;
  momentRef: MutableRefObject<number | null>;
}

/**
 * Records the clock time at the moment `opened` flips true, shared via ref
 * so the lid and ingredients can independently time their own animation off
 * a single shared start instant without prop-driven re-renders.
 */
function OpenClock({ opened, momentRef }: OpenClockProps) {
  useFrame((state) => {
    if (opened && momentRef.current === null) momentRef.current = state.clock.elapsedTime;
    if (!opened) momentRef.current = null;
  });
  return null;
}

interface FoodBoxSceneProps {
  /** Set true once to trigger the chef lifting the lid and the reveal. */
  opened: boolean;
  reducedMotion?: boolean;
}

/**
 * The "About" reveal scene: a chef opens a spice crate and its contents —
 * saffron rice, whole spices, chilies, herbs — spring out and settle into
 * place. Everything is procedural (no external models/textures).
 */
export function FoodBoxScene({ opened, reducedMotion = false }: FoodBoxSceneProps) {
  const momentRef = useRef<number | null>(null);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 6.5], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 7, 15]} />

      <ambientLight intensity={0.3} />
      <spotLight position={[4, 6, 5]} angle={0.4} penumbra={1} intensity={2.2} color="#fff2d6" castShadow />
      <pointLight position={[-5, -1, 2]} intensity={1.2} color="#e8821e" />
      <pointLight position={[0, -2, 4]} intensity={0.7} color="#d4af37" />

      <OpenClock opened={opened} momentRef={momentRef} />

      <Suspense fallback={null}>
        <FoodBox momentRef={momentRef} reducedMotion={reducedMotion} />
        <Ingredients momentRef={momentRef} reducedMotion={reducedMotion} />
        <Particles />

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

export default FoodBoxScene;
