import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/agera-s.glb';
const TARGET_LENGTH_METERS = 4.293;

// Preload with Draco and Meshopt decoders enabled
useGLTF.preload(MODEL_PATH, true, true);

interface AgeraGltfModelProps {
  onLoaded?: () => void;
}

/**
 * Genuine Koenigsegg Agera S GLB Loader.
 * Strictly loads /models/agera-s.glb with Draco & Meshopt support, normalizes
 * scale to 4.293 m length, aligns longitudinal axis along Z, centers X/Z at
 * origin, rests tires flush on y = 0, and preserves all original PBR materials.
 */
export function AgeraGltfModel({ onLoaded }: AgeraGltfModelProps) {
  const gltf = useGLTF(MODEL_PATH, true, true);

  const normalizedGroup = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.updateMatrixWorld(true);

    const rawBox = new THREE.Box3().setFromObject(clone);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);

    const dominantLength = Math.max(rawSize.x, rawSize.z, 0.001);
    const scaleFactor = TARGET_LENGTH_METERS / dominantLength;

    const scaledWrapper = new THREE.Group();
    scaledWrapper.add(clone);
    scaledWrapper.scale.setScalar(scaleFactor);

    // Orient longest horizontal axis along Z if model was exported along X
    if (rawSize.x > rawSize.z * 1.15) {
      scaledWrapper.rotation.y = Math.PI / 2;
    }

    const centeredRoot = new THREE.Group();
    centeredRoot.add(scaledWrapper);
    centeredRoot.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(centeredRoot);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    scaledWrapper.position.x -= scaledCenter.x;
    scaledWrapper.position.z -= scaledCenter.z;
    scaledWrapper.position.y -= scaledBox.min.y;

    centeredRoot.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    return centeredRoot;
  }, [gltf.scene]);

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  return <primitive object={normalizedGroup} />;
}
