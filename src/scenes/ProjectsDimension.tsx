import { Float, Html, Text } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface ProjectCardProps {
  position: [number, number, number];
  title: string;
  index: number;
}

function ProjectCard({ position, title, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Smooth scale transition on hover
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      
      // Slight rotation based on time and index
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.1;
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <boxGeometry args={[3, 2, 0.1]} />
          <meshPhysicalMaterial
            color={hovered ? '#ff00aa' : '#222222'}
            metalness={0.9}
            roughness={0.1}
            clearcoat={1}
            transmission={0.5}
            transparent
            opacity={0.8}
          />
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {title}
          </Text>
          {hovered && (
            <Html position={[0, -1.5, 0]} center transform>
              <div className="bg-black/80 text-white p-4 rounded border border-pink-500 backdrop-blur-md w-64 text-center pointer-events-none">
                <h3 className="font-bold text-lg mb-2">Project Details</h3>
                <p className="text-sm text-gray-300">Click to enter the portal and explore this dimension.</p>
              </div>
            </Html>
          )}
        </mesh>
      </Float>
    </group>
  );
}

export function ProjectsDimension() {
  return (
    <group position={[0, 0, 0]}>
      {/* Layout cards in a semi-circle or portal arrangement */}
      <ProjectCard position={[-4, 0, 0]} title="PROJECT: NEBULA" index={0} />
      <ProjectCard position={[0, 0, -2]} title="PROJECT: QUANTUM" index={1} />
      <ProjectCard position={[4, 0, 0]} title="PROJECT: HORIZON" index={2} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 5]} intensity={2} color="#ff00aa" />
    </group>
  );
}
