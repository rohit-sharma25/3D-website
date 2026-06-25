import { Float, Text, MeshTransmissionMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export default function Testimonials() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[6, 3, 0.2]} />
          {/* High quality glass material for Awwwards-level look */}
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#ffffff"
            resolution={512}
          />
          <Text
            position={[0, 0.5, 0.15]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            maxWidth={5}
            textAlign="center"
          >
            "A visionary approach to creative coding."
          </Text>
          <Text
            position={[0, -0.5, 0.15]}
            fontSize={0.15}
            color="#00ffcc"
            anchorX="center"
            anchorY="middle"
          >
            - ALICE V., DESIGN DIRECTOR
          </Text>
        </mesh>
      </Float>
      
      {/* Glow behind the panel */}
      <pointLight position={[0, 0, -2]} intensity={2} color="#00ffcc" />
    </group>
  );
}
