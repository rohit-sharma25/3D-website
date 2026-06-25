import { Float, Icosahedron, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export function AIAssistant() {
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x = time * 0.5;
      innerCoreRef.current.rotation.y = time * 0.8;
    }
    if (outerShellRef.current) {
      outerShellRef.current.rotation.x = -time * 0.2;
      outerShellRef.current.rotation.y = -time * 0.3;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <Float speed={3} rotationIntensity={1} floatIntensity={2}>
        {/* Outer orbital shell */}
        <Icosahedron ref={outerShellRef} args={[1.5, 1]} position={[0, 0, 0]}>
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.15} />
        </Icosahedron>

        {/* Inner energy core */}
        <Sphere ref={innerCoreRef} args={[0.8, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#8a2be2"
            emissive="#4b0082"
            emissiveIntensity={2}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            metalness={0.8}
            roughness={0.2}
            distort={0.4}
            speed={3}
          />
        </Sphere>
      </Float>
    </group>
  );
}
