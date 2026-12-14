import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, useProgress } from '@react-three/drei';
import * as THREE from 'three';
import {
  detailOffset,
  prefersReducedMotion,
  scrollState,
} from '../lib/scrollState';
import { AgeraGltfModel } from './AgeraGltfModel';
import { ModelErrorBoundary } from './ModelErrorBoundary';
import { StudioEnvironment } from './StudioEnvironment';

interface CarRigProps {
  isMobile: boolean;
  onModelReady: () => void;
  onModelError: (error: Error) => void;
}

const _lookTarget = new THREE.Vector3();

function CarRig({ isMobile, onModelReady, onModelError }: CarRigProps) {
  const carGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const reduced = prefersReducedMotion();

  useEffect(() => {
    _lookTarget.set(scrollState.lookX, scrollState.lookY, scrollState.lookZ);
  }, []);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const dampSpeed = reduced ? 18 : 8.5;

    const group = carGroupRef.current;
    if (group) {
      group.position.x = THREE.MathUtils.damp(
        group.position.x,
        scrollState.carX,
        dampSpeed,
        dt
      );
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        scrollState.carY,
        dampSpeed,
        dt
      );
      group.position.z = THREE.MathUtils.damp(
        group.position.z,
        scrollState.carZ,
        dampSpeed,
        dt
      );
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        scrollState.carRotY,
        dampSpeed,
        dt
      );

      const nextScale = THREE.MathUtils.damp(
        group.scale.x,
        scrollState.carScale,
        dampSpeed,
        dt
      );
      group.scale.setScalar(nextScale);
    }

    const offsetCamX = detailOffset.active ? detailOffset.camX : 0;
    const offsetCamY = detailOffset.active ? detailOffset.camY : 0;
    const offsetCamZ = detailOffset.active ? detailOffset.camZ : 0;
    const offsetLookX = detailOffset.active ? detailOffset.lookX : 0;
    const offsetLookY = detailOffset.active ? detailOffset.lookY : 0;
    const offsetLookZ = detailOffset.active ? detailOffset.lookZ : 0;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      scrollState.camX + offsetCamX,
      dampSpeed,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      scrollState.camY + offsetCamY,
      dampSpeed,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      scrollState.camZ + offsetCamZ,
      dampSpeed,
      dt
    );

    _lookTarget.x = THREE.MathUtils.damp(
      _lookTarget.x,
      scrollState.lookX + offsetLookX,
      dampSpeed,
      dt
    );
    _lookTarget.y = THREE.MathUtils.damp(
      _lookTarget.y,
      scrollState.lookY + offsetLookY,
      dampSpeed,
      dt
    );
    _lookTarget.z = THREE.MathUtils.damp(
      _lookTarget.z,
      scrollState.lookZ + offsetLookZ,
      dampSpeed,
      dt
    );

    camera.lookAt(_lookTarget);
  });

  return (
    <group
      ref={carGroupRef}
      position={[scrollState.carX, scrollState.carY, scrollState.carZ]}
      rotation={[0, scrollState.carRotY, 0]}
      scale={scrollState.carScale}
    >
      <ModelErrorBoundary onError={onModelError}>
        <Suspense fallback={null}>
          <AgeraGltfModel onLoaded={onModelReady} />
          {/* Baked studio floor shadow anchored beneath the loaded vehicle */}
          <ContactShadows
            position={[0, 0.002, 0]}
            opacity={0.44}
            scale={isMobile ? 7.5 : 9.5}
            blur={2.3}
            far={2.6}
            resolution={isMobile ? 256 : 512}
            frames={1}
            color="#050507"
          />
        </Suspense>
      </ModelErrorBoundary>
    </group>
  );
}

function LoadingOverlay({ ready }: { ready: boolean }) {
  const { progress } = useProgress();
  const displayProgress = ready ? 100 : Math.max(8, Math.round(progress));

  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fafafa] text-[#0a0a0a] pointer-events-none transition-opacity duration-200 ease-out ${
        ready ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span className="font-display-optical text-xs tracking-[0.36em] uppercase">
        AGERA S
      </span>
      <div className="mt-4 h-px w-36 bg-neutral-200 overflow-hidden">
        <div
          className="h-full bg-neutral-900 transition-transform duration-150 ease-out motion-reduce:transition-none origin-left"
          style={{ transform: `scaleX(${displayProgress / 100})` }}
        />
      </div>
      <span className="mt-2.5 text-[10px] tracking-[0.26em] uppercase text-neutral-500 tabular-nums">
        PREPARING STUDIO — {displayProgress}%
      </span>
    </div>
  );
}

export function AgeraScene() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const handleModelReady = useCallback(() => {
    setReady(true);
  }, []);

  const handleModelError = useCallback((error: Error) => {
    setLoadError(error.message || 'Unknown GLTF loader error');
    setReady(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <>
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 0 }}
        className="pointer-events-none select-none"
        aria-hidden="true"
      >
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          camera={{
            fov: isMobile ? 38 : 34,
            near: 0.1,
            far: 50,
            position: [scrollState.camX, scrollState.camY, scrollState.camZ],
          }}
        >
          <StudioEnvironment isMobile={isMobile} />
          <CarRig
            isMobile={isMobile}
            onModelReady={handleModelReady}
            onModelError={handleModelError}
          />
        </Canvas>
      </div>

      <LoadingOverlay ready={ready} />

      {loadError && (
        <div
          role="alert"
          className="fixed bottom-4 right-5 z-30 max-w-sm border border-neutral-400/40 bg-black/80 px-4 py-2.5 text-white backdrop-blur-md"
        >
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase">
            Failed to load /models/agera-s.glb
          </p>
          <p className="mt-1 text-xs text-neutral-300">
            {loadError}. Check the browser console for details.
          </p>
        </div>
      )}
    </>
  );
}
