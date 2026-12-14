import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../lib/scrollState';

interface StudioEnvironmentProps {
  isMobile: boolean;
}

/**
 * Physical automotive photography studio lighting rig.
 * Interpolates ambient/key/rim studio lighting smoothly with scrollState.themeProgress
 * so the surrounding atmosphere shifts from bright white studio to dark gallery
 * while the car's own materials remain completely consistent.
 */
export function StudioEnvironment({ isMobile }: StudioEnvironmentProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  useFrame(() => {
    const t = scrollState.themeProgress;
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(1.55, 1.85, t);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(0.95, 0.35, t);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(0.8, 2.2, t);
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.65, 0.22, t);
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiLightRef}
        args={['#ffffff', '#d4d6dc', 0.65]}
      />

      {/* Soft overhead studio key light */}
      <directionalLight
        ref={keyLightRef}
        position={[4.5, 7.5, 5.0]}
        intensity={1.55}
        color="#ffffff"
        castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
      />

      {/* Large soft studio fill light */}
      <directionalLight
        ref={fillLightRef}
        position={[-5.5, 3.5, 4.0]}
        intensity={0.95}
        color="#f3f5fa"
      />

      {/* Crisp rear-quarter rim light for dark theme silhouette definition */}
      <spotLight
        ref={rimLightRef}
        position={[-4.2, 4.2, -5.2]}
        angle={0.62}
        penumbra={0.85}
        intensity={0.8}
        color="#f8faff"
      />

      {/* Procedural studio softbox reflections (zero external HDRI fetch) */}
      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Overhead long softbox strip */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#ffffff"
            position={[0, 5, -2]}
            scale={[10, 2.2, 1]}
            target={[0, 0, 0]}
          />
          {/* Left studio bounce wall */}
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#f4f6fb"
            position={[-6, 1.5, 2]}
            scale={[7, 3, 1]}
            target={[0, 0, 0]}
          />
          {/* Right studio bounce wall */}
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#f0f3f8"
            position={[6, 1.5, 2]}
            scale={[7, 3, 1]}
            target={[0, 0, 0]}
          />
          {/* Rear rim accent strip */}
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[0, 3.5, 6]}
            scale={[8, 1.1, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
