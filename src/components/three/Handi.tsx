import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A procedurally generated copper "handi" (the traditional pot in which
 * Hyderabadi biryani is dum-cooked). Built from a LatheGeometry profile so no
 * external 3D model/asset is required — keeping the project fully free and
 * self-contained. Gently floats and rotates.
 */
export function Handi() {
  const group = useRef<THREE.Group>(null);

  // Lathe profile (x = radius, y = height) describing the pot's silhouette.
  const bodyGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    points.push(new THREE.Vector2(0.0, -1.0)); // base center
    points.push(new THREE.Vector2(0.55, -1.0)); // base edge
    points.push(new THREE.Vector2(0.95, -0.6));
    points.push(new THREE.Vector2(1.12, 0.0)); // belly
    points.push(new THREE.Vector2(1.0, 0.55));
    points.push(new THREE.Vector2(0.78, 0.85)); // neck
    points.push(new THREE.Vector2(0.92, 0.95)); // rim flare
    return new THREE.LatheGeometry(points, 64);
  }, []);

  const copper = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#b5651d',
        metalness: 1,
        roughness: 0.28,
        emissive: '#3a1c06',
        emissiveIntensity: 0.4,
      }),
    []
  );

  const gold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d4af37',
        metalness: 1,
        roughness: 0.18,
        emissive: '#6b540f',
        emissiveIntensity: 0.5,
      }),
    []
  );

  // Saffron rice mound peeking out of the top.
  const rice = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f3e2b3',
        roughness: 0.9,
        metalness: 0,
        emissive: '#e8821e',
        emissiveIntensity: 0.12,
      }),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.18;
    group.current.position.y = Math.sin(t * 0.8) * 0.07;
  });

  return (
    <group ref={group} scale={1.15}>
      {/* Pot body */}
      <mesh geometry={bodyGeometry} material={copper} castShadow receiveShadow />

      {/* Decorative gold rim */}
      <mesh position={[0, 0.92, 0]} material={gold}>
        <torusGeometry args={[0.86, 0.055, 16, 64]} />
      </mesh>

      {/* Gold base ring */}
      <mesh position={[0, -1.0, 0]} material={gold}>
        <torusGeometry args={[0.55, 0.05, 16, 48]} />
      </mesh>

      {/* Side handles */}
      {[1, -1].map((dir) => (
        <mesh key={dir} position={[dir * 1.05, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
          <torusGeometry args={[0.22, 0.04, 12, 32, Math.PI]} />
        </mesh>
      ))}

      {/* Rice mound */}
      <mesh position={[0, 0.95, 0]} material={rice} scale={[1, 0.45, 1]}>
        <sphereGeometry args={[0.74, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
    </group>
  );
}
