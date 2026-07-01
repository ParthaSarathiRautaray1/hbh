import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

interface FoodBoxProps {
  /** Clock time (seconds) at which the lid should start opening, or null while closed. */
  momentRef: MutableRefObject<number | null>;
  reducedMotion?: boolean;
}

/**
 * A procedural wooden spice crate with a hinged lid — the "food box" the
 * chef pries open to reveal the ingredients inside. Built entirely from
 * primitive geometry so no external 3D model/asset is required.
 */
export function FoodBox({ momentRef, reducedMotion = false }: FoodBoxProps) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);

  const wood = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#5a3a22', roughness: 0.85, metalness: 0.05 }),
    []
  );
  const woodDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#42281a', roughness: 0.9, metalness: 0.05 }),
    []
  );
  const gold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d4af37',
        metalness: 1,
        roughness: 0.2,
        emissive: '#6b540f',
        emissiveIntensity: 0.4,
      }),
    []
  );
  const innerGlow = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2b1608',
        emissive: '#e8821e',
        emissiveIntensity: 0.5,
        roughness: 1,
      }),
    []
  );
  const glove = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f5f0e6', roughness: 0.55, metalness: 0 }),
    []
  );

  useFrame((state) => {
    if (!group.current || !lid.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.6) * 0.04;

    const start = momentRef.current;
    let openProgress = 0;
    if (start !== null) {
      openProgress = reducedMotion ? 1 : THREE.MathUtils.clamp((t - start) / 0.6, 0, 1);
    }
    const eased = easeOutCubic(openProgress);
    lid.current.rotation.x = -eased * 2.6; // swings open and rests back against the crate
    lid.current.position.z = -0.02 * eased;
  });

  return (
    <group ref={group} scale={1.05} position={[0, -0.15, 0]}>
      {/* Crate base */}
      <mesh material={wood} position={[0, -0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.95, 1.7]} />
      </mesh>

      {/* Dark inner cavity, glowing warmly to suggest contents within */}
      <mesh material={innerGlow} position={[0, -0.35, 0]}>
        <boxGeometry args={[1.42, 0.55, 1.42]} />
      </mesh>

      {/* Gold rim around the crate mouth */}
      <mesh material={gold} position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.05, 12, 4]} />
      </mesh>

      {/* Corner posts for a crate look */}
      {[
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ].map(([sx, sz], i) => (
        <mesh key={i} material={woodDark} position={[sx * 0.78, -0.55, sz * 0.78]} castShadow>
          <boxGeometry args={[0.14, 1.0, 0.14]} />
        </mesh>
      ))}

      {/* Hinged lid — pivots at the back edge */}
      <group ref={lid} position={[0, -0.06, -0.82]}>
        <mesh material={wood} position={[0, 0.05, 0.82]} castShadow>
          <boxGeometry args={[1.78, 0.14, 1.78]} />
        </mesh>
        <mesh material={gold} position={[0, 0.13, 0.82]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.035, 10, 4]} />
        </mesh>

        {/* Chef's gloved hands, gripping the lid's front edge as it lifts —
            they share the lid's own transform so they swing open in perfect sync. */}
        {[1, -1].map((side) => (
          <group key={side} position={[side * 0.6, 0.16, 1.05]} rotation={[0.25, 0, side * -0.2]}>
            <mesh material={glove} castShadow>
              <sphereGeometry args={[0.15, 16, 12]} />
            </mesh>
            <mesh material={gold} position={[0, -0.16, -0.02]}>
              <cylinderGeometry args={[0.12, 0.14, 0.14, 12]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
