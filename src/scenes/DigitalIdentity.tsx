import { Float, Text } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export function DigitalIdentity() {
  const groupRef = useRef<THREE.Group>(null);

  // Subtle pulsing/rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Holographic Card Base */}
        <mesh position={[0, 0, -1]}>
          <planeGeometry args={[3, 4]} />
          <meshPhysicalMaterial 
            color="#00ffcc" 
            transparent 
            opacity={0.1} 
            roughness={0.1}
            transmission={0.9}
            thickness={0.5}
            envMapIntensity={2}
          />
        </mesh>
        
        {/* Hologram Edge/Wireframe */}
        <mesh position={[0, 0, -1]}>
          <planeGeometry args={[3.05, 4.05]} />
          <meshBasicMaterial color="#00ffcc" wireframe opacity={0.3} transparent />
        </mesh>

        {/* Text content */}
        <Text
          position={[0, 1, 0]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          IDENTITY STREAM
        </Text>
        <Text
          position={[0, 0, 0]}
          fontSize={0.15}
          color="#00ffcc"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.5}
          textAlign="center"
        >
          {`01001000 01000101 01001100 01001100 01001111\nINITIALIZING PROTOCOLS...\nESTABLISHING CONNECTION`}
        </Text>
      </Float>
    </group>
  );
}
