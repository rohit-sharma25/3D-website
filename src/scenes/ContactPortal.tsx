import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Torus } from '@react-three/drei';

export default function ContactPortal() {
  const portalRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const ringRef3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (ringRef1.current && ringRef2.current && ringRef3.current) {
      ringRef1.current.rotation.z = time * 0.5;
      ringRef2.current.rotation.x = time * 0.3;
      ringRef2.current.rotation.y = time * 0.4;
      ringRef3.current.rotation.y = -time * 0.2;
      ringRef3.current.rotation.z = -time * 0.5;
    }
  });

  return (
    <group ref={portalRef} position={[0, 0, 0]}>
      {/* Outer rotating rings representing the portal */}
      <Torus ref={ringRef1} args={[4, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#ff00aa" emissive="#ff00aa" emissiveIntensity={2} />
      </Torus>
      <Torus ref={ringRef2} args={[3.5, 0.05, 16, 100]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={1} />
      </Torus>
      <Torus ref={ringRef3} args={[3, 0.02, 16, 100]} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={3} />
      </Torus>

      {/* Inner glowing core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      
      <pointLight position={[0, 0, 0]} intensity={5} color="#ff00aa" distance={10} />
    </group>
  );
}
