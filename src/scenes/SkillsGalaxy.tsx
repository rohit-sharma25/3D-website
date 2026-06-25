import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { usePerformance } from '../hooks/usePerformance';
import { useReducedMotion } from '../hooks/useReducedMotion';

const MAX_SKILL_COUNT = 50;
const MIN_SKILL_COUNT = 20;

// Pure deterministic hash function (no Math.random, no side effects)
function hash(i: number): number {
  let h = (i * 374761393 + 668265263) >>> 0;
  h = ((h ^ (h >>> 13)) * 1274126177) >>> 0;
  return (h ^ (h >>> 16)) / 2147483648;
}

function generateGalaxyPositions(count: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Use hash instead of Math.random for pure deterministic randomness
    const radius = 5 + hash(i * 3) * 10;
    const theta = hash(i * 3 + 1) * Math.PI * 2;
    const phi = Math.acos(hash(i * 3 + 2) * 2 - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
}

function generateLineGeometry(positions: Float32Array, count: number) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const p1 = new THREE.Vector3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
    for (let j = i + 1; j < count; j++) {
      const p2 = new THREE.Vector3(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
      if (p1.distanceTo(p2) < 5) {
        points.push(p1, p2);
      }
    }
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

export function SkillsGalaxy() {
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const dummyRef = useRef(new THREE.Object3D());
  const { isLowQuality } = usePerformance();
  const prefersReducedMotion = useReducedMotion();

  const skillCount = isLowQuality ? MIN_SKILL_COUNT : MAX_SKILL_COUNT;

  // Generate positions with pure deterministic function (no Math.random during render)
  const positions = useMemo(() => generateGalaxyPositions(skillCount), [skillCount]);

  // Generate connecting lines
  const lineGeometry = useMemo(() => generateLineGeometry(positions, skillCount), [positions, skillCount]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const dummy = dummyRef.current;
    
    // Slow or stop motion based on accessibility preferences
    const rotationSpeed = prefersReducedMotion ? 0.005 : 0.05;
    const wobbleSpeed = prefersReducedMotion ? 0 : 2;
    
    if (instancedMeshRef.current) {
      // Rotate the entire galaxy slowly
      instancedMeshRef.current.rotation.y = time * rotationSpeed;
      instancedMeshRef.current.rotation.x = prefersReducedMotion ? 0 : Math.sin(time * 0.1) * 0.1;

      // Update instance matrices for individual floating
      for (let i = 0; i < skillCount; i++) {
        dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
        
        // Add some local wobble if motion isn't reduced
        if (!prefersReducedMotion) {
           dummy.position.y += Math.sin(time * wobbleSpeed + i) * 0.2;
        }
        
        dummy.updateMatrix();
        instancedMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = time * rotationSpeed;
      linesRef.current.rotation.x = prefersReducedMotion ? 0 : Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <instancedMesh ref={instancedMeshRef} args={[undefined, undefined, skillCount]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#00ffcc" emissive="#003322" roughness={0.2} metalness={0.8} />
      </instancedMesh>
      
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}
