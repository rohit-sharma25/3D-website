import { Canvas } from '@react-three/fiber';
import type { ReactNode } from 'react';
import { usePerformance } from '../../hooks/usePerformance';
import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';

interface SceneCanvasProps {
  children: ReactNode;
}

export function SceneCanvas({ children }: SceneCanvasProps) {
  const { isLowQuality } = usePerformance();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ width: '100vw', height: '100vh' }}
        eventPrefix="client"
        dpr={isLowQuality ? [1, 1] : [1, 2]}
        gl={{ powerPreference: 'high-performance', antialias: !isLowQuality }}
      >
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        {/* Performance optimization helpers from Drei */}
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        {children}
      </Canvas>
    </div>
  );
}
