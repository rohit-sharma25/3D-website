import { PerspectiveCamera } from '@react-three/drei';
import { forwardRef } from 'react';
import * as THREE from 'three';

interface CameraRigProps {
  position?: [number, number, number];
}

export const CameraRig = forwardRef<THREE.PerspectiveCamera, CameraRigProps>(
  ({ position = [0, 0, 5] }, ref) => {
    return (
      <PerspectiveCamera
        ref={ref}
        makeDefault
        position={position}
        fov={75}
      />
    );
  }
);

CameraRig.displayName = 'CameraRig';
