import { useThree } from '@react-three/fiber';
import { useEffect, useRef, Suspense, lazy } from 'react';
import * as THREE from 'three';
import { CameraRig } from './canvas/CameraRig';
import { initMasterTimeline } from '../animations/masterTimeline';

// Lazy load scenes for code-splitting and performance
const DigitalIdentity = lazy(() => import('../scenes/DigitalIdentity').then(module => ({ default: module.DigitalIdentity })));
const AIAssistant = lazy(() => import('../scenes/AIAssistant').then(module => ({ default: module.AIAssistant })));
const SkillsGalaxy = lazy(() => import('../scenes/SkillsGalaxy').then(module => ({ default: module.SkillsGalaxy })));
const ProjectsDimension = lazy(() => import('../scenes/ProjectsDimension').then(module => ({ default: module.ProjectsDimension })));
const Testimonials = lazy(() => import('../scenes/Testimonials'));
const ContactPortal = lazy(() => import('../scenes/ContactPortal'));

import { usePerformance } from '../hooks/usePerformance';

export function SceneManager() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const scenesGroupRef = useRef<THREE.Group>(null);
  const tlRef = useRef<gsap.core.Timeline | undefined | null>(null);
  const { set } = useThree();
  const { isMobile } = usePerformance();

  useEffect(() => {
    if (cameraRef.current) {
      set({ camera: cameraRef.current });
    }
  }, [set]);

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const tl = initMasterTimeline(cameraRef, scenesGroupRef, isMobile);
      tlRef.current = tl;
    }, 100);
    return () => {
      clearTimeout(timer);
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
    };
  }, [isMobile]);

  return (
    <>
      <CameraRig ref={cameraRef} />
      <group ref={scenesGroupRef}>
        <Suspense fallback={null}>
          <group position={[0, -10, 0]}>
            <DigitalIdentity />
          </group>
          <group position={[10, -10, 3]}>
            <AIAssistant />
          </group>
          <group position={[10, -20, 10]}>
            <SkillsGalaxy />
          </group>
          <group position={[0, -30, 0]}>
            <ProjectsDimension />
          </group>
          <group position={[-10, -30, 5]}>
            <Testimonials />
          </group>
          <group position={[0, -40, 0]}>
            <ContactPortal />
          </group>
        </Suspense>
      </group>
    </>
  );
}
