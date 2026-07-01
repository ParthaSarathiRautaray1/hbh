import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function easeOutBack(t: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

type Shape = 'sphere' | 'cone' | 'cylinder' | 'torus' | 'icosahedron' | 'octahedron';

interface IngredientDef {
  shape: Shape;
  color: string;
  emissive?: string;
  size: number;
  /** Resting spot the ingredient flies to once it clears the box. */
  target: [number, number, number];
  targetRot: [number, number, number];
  /** Non-uniform scale for leaf/disc-like pieces. */
  baseScale?: [number, number, number];
  delay: number;
  arc: number;
  spin: number;
}

// Biryani essentials, each staggered so they appear to spring out at random.
const ITEMS: IngredientDef[] = [
  { shape: 'sphere', color: '#f3e2b3', emissive: '#e8821e', size: 0.32, target: [-1.2, -0.55, 0.9], targetRot: [0, 0, 0], delay: 0.0, arc: 1.1, spin: 4 }, // saffron rice
  { shape: 'cone', color: '#b3361f', size: 0.22, target: [1.15, -0.72, 0.75], targetRot: [0.3, 0, 0.2], delay: 0.14, arc: 1.4, spin: 6 }, // red chili
  { shape: 'sphere', color: '#3f6b2e', size: 0.24, baseScale: [1, 0.32, 1.6], target: [-0.95, -0.78, -0.85], targetRot: [1.4, 0.4, 0], delay: 0.28, arc: 1.0, spin: 5 }, // bay leaf
  { shape: 'cylinder', color: '#8a5a2b', size: 0.16, target: [0.95, -0.75, -0.95], targetRot: [0, 0, 1.4], delay: 0.42, arc: 1.2, spin: 5.5 }, // cinnamon stick
  { shape: 'icosahedron', color: '#6b4a2a', size: 0.15, target: [1.3, -0.6, -0.05], targetRot: [0.6, 0.6, 0], delay: 0.56, arc: 1.3, spin: 7 }, // star anise
  { shape: 'octahedron', color: '#4d7a34', size: 0.13, target: [-1.3, -0.68, 0.05], targetRot: [0, 0.4, 0], delay: 0.7, arc: 1.5, spin: 8 }, // cardamom pod
  { shape: 'torus', color: '#e8c873', size: 0.2, target: [0.3, -0.82, 1.2], targetRot: [1.57, 0, 0], delay: 0.84, arc: 1.1, spin: 6 }, // fried onion ring
  { shape: 'sphere', color: '#e8c94a', size: 0.22, target: [-0.35, -0.7, 1.25], targetRot: [0, 0, 0], delay: 0.98, arc: 1.0, spin: 4.5 }, // lemon
];

const START = new THREE.Vector3(0, -0.15, 0.15);

function Geometry({ shape, size }: { shape: Shape; size: number }) {
  switch (shape) {
    case 'sphere':
      return <sphereGeometry args={[size, 20, 16]} />;
    case 'cone':
      return <coneGeometry args={[size * 0.6, size * 2, 12]} />;
    case 'cylinder':
      return <cylinderGeometry args={[size * 0.4, size * 0.4, size * 2.4, 10]} />;
    case 'torus':
      return <torusGeometry args={[size, size * 0.35, 10, 24]} />;
    case 'icosahedron':
      return <icosahedronGeometry args={[size, 0]} />;
    case 'octahedron':
      return <octahedronGeometry args={[size, 0]} />;
  }
}

interface IngredientItemProps {
  def: IngredientDef;
  momentRef: MutableRefObject<number | null>;
  reducedMotion: boolean;
}

function IngredientItem({ def, momentRef, reducedMotion }: IngredientItemProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const target = useMemo(() => new THREE.Vector3(...def.target), [def.target]);
  const base = def.baseScale ?? [1, 1, 1];
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: def.color,
        roughness: 0.6,
        metalness: 0.05,
        emissive: def.emissive ?? '#000000',
        emissiveIntensity: def.emissive ? 0.25 : 0,
      }),
    [def.color, def.emissive]
  );

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const openAt = momentRef.current;
    if (openAt === null) {
      m.visible = false;
      return;
    }

    if (reducedMotion) {
      m.visible = true;
      m.position.copy(target);
      m.rotation.set(...def.targetRot);
      m.scale.set(base[0], base[1], base[2]);
      return;
    }

    const t = state.clock.elapsedTime;
    const duration = 0.85;
    const localT = t - openAt - def.delay;
    if (localT < 0) {
      m.visible = false;
      return;
    }
    m.visible = true;

    const p = THREE.MathUtils.clamp(localT / duration, 0, 1);
    const eased = easeOutBack(p);
    const posT = THREE.MathUtils.clamp(eased, -0.3, 1.15);
    m.position.lerpVectors(START, target, posT);
    m.position.y += Math.sin(Math.min(p, 1) * Math.PI) * def.arc * (1 - p * 0.3);

    const scaleP = THREE.MathUtils.lerp(0.05, 1, easeOutBack(Math.min(p * 1.6, 1)));
    m.scale.set(base[0] * scaleP, base[1] * scaleP, base[2] * scaleP);

    const spinDecay = Math.max(1 - p, 0);
    m.rotation.x += def.spin * spinDecay * 0.02;
    m.rotation.y += def.spin * spinDecay * 0.025;

    if (p >= 1) {
      m.position.y = target.y + Math.sin(t * 1.2 + seed) * 0.03;
      m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, def.targetRot[0], 0.05);
      m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, def.targetRot[2], 0.05);
    }
  });

  return (
    <mesh ref={mesh} material={material} castShadow>
      <Geometry shape={def.shape} size={def.size} />
    </mesh>
  );
}

interface IngredientsProps {
  momentRef: MutableRefObject<number | null>;
  reducedMotion?: boolean;
}

/**
 * The biryani ingredients that pop out of the crate once the chef lifts the
 * lid — rice, whole spices, chilies, herbs — each springing to its own
 * resting spot on a staggered delay so the reveal feels alive and random.
 */
export function Ingredients({ momentRef, reducedMotion = false }: IngredientsProps) {
  return (
    <group>
      {ITEMS.map((def, i) => (
        <IngredientItem key={i} def={def} momentRef={momentRef} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}
