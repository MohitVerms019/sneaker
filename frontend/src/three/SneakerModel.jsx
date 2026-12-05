import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/** The model is normalised to this footprint so every GLB frames the same way. */
const TARGET_LENGTH = 4.6;

/**
 * Canonical part names mapped to the spellings used by real-world exports.
 * Values are compared after stripping everything except a-z / 0-9.
 */
const PART_ALIASES = {
  upper: ['upper', 'vamp', 'quarter', 'mainbody', 'body'],
  toeBox: ['toebox', 'toecap', 'toe', 'mudguard', 'toepanel'],
  sidePanels: ['sidepanels', 'sidepanel', 'panels', 'panel', 'quarterpanel', 'sidestripe'],
  logo: ['logo', 'swoosh', 'swooshmark', 'brand', 'mark', 'tick'],
  laces: ['laces', 'lace', 'shoelaces', 'strings', 'lacings'],
  tongue: ['tongue', 'tonguelabel', 'tonguetag'],
  heel: ['heel', 'heelcounter', 'heelpanel', 'heelwrap', 'counter'],
  midsole: ['midsole', 'mid', 'foam', 'cushioning'],
  outsole: ['outsole', 'sole', 'tread', 'outsoleunit'],
  stitching: ['stitching', 'stitch', 'stitches', 'seams', 'thread'],
  eyelets: ['eyelets', 'eyelet', 'laceholes', 'lacehole', 'grommets', 'grommet'],
  collar: ['collar', 'innerlining', 'lining', 'anklecollar', 'ankle', 'innercollar'],
};

const CANONICAL_PARTS = Object.keys(PART_ALIASES);

const normalize = (value) => (value || '').toLowerCase().replace(/[^a-z0-9]/g, '');

const resolvePart = (...candidates) => {
  for (const candidate of candidates) {
    const value = normalize(candidate);
    if (!value) continue;
    if (CANONICAL_PARTS.includes(value)) return value;
    for (const part of CANONICAL_PARTS) {
      if (PART_ALIASES[part].includes(value)) return part;
    }
  }
  return null;
};

/**
 * Loads a GLB, clones it (so the cached asset is never mutated), normalises its
 * scale/orientation and applies the semantic part colours to matching materials.
 */
export default function SneakerModel({ modelPath, colors, selectedPart, onSelectPart }) {
  const { scene } = useGLTF(modelPath);

  const model = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      const clones = materials.map((material) => {
        const next = material.clone();
        next.userData.part = resolvePart(material.name, child.name);
        // Remember the source highlight state so selecting a part can be undone.
        next.userData.baseEmissive = next.emissive ? next.emissive.clone() : null;
        next.userData.baseEmissiveIntensity = next.emissiveIntensity ?? 1;
        return next;
      });
      child.material = Array.isArray(child.material) ? clones : clones[0];
      child.userData.part = clones[0]?.userData.part ?? resolvePart(child.name);
    });

    // Wrap the asset so normalisation never touches the cached scene's transforms.
    const wrapper = new THREE.Group();
    wrapper.add(clone);
    wrapper.updateMatrixWorld(true);

    // Some exports model the shoe along Z instead of X. Rotate those to match
    // the studio's fixed camera and turntable.
    const initialBox = new THREE.Box3().setFromObject(wrapper);
    const initialSize = initialBox.getSize(new THREE.Vector3());
    if (initialSize.z > initialSize.x * 1.15 && initialSize.z > initialSize.y) {
      clone.rotation.y += Math.PI / 2;
      wrapper.updateMatrixWorld(true);
    }

    // Fit the longest horizontal edge to a consistent footprint.
    const sizedBox = new THREE.Box3().setFromObject(wrapper);
    const size = sizedBox.getSize(new THREE.Vector3());
    const footprint = Math.max(size.x, size.z);
    if (Number.isFinite(footprint) && footprint > 0) {
      wrapper.scale.setScalar(TARGET_LENGTH / footprint);
      wrapper.updateMatrixWorld(true);
    }

    // Centre on X/Z and sit the outsole exactly on the floor.
    const finalBox = new THREE.Box3().setFromObject(wrapper);
    const center = finalBox.getCenter(new THREE.Vector3());
    wrapper.position.x -= center.x;
    wrapper.position.z -= center.z;
    wrapper.position.y -= finalBox.min.y;

    return wrapper;
  }, [scene]);

  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of materials) {
        const part = material.userData.part;
        const value = part ? colors?.[part] : null;
        if (value) {
          material.color.set(value);
          material.needsUpdate = true;
        }
      }
    });
  }, [model, colors]);

  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of materials) {
        const active = Boolean(selectedPart) && material.userData.part === selectedPart;
        if (material.emissive && material.userData.baseEmissive) {
          if (active) {
            material.emissive.set('#D7FF3F');
            material.emissiveIntensity = 0.22;
          } else {
            material.emissive.copy(material.userData.baseEmissive);
            material.emissiveIntensity = material.userData.baseEmissiveIntensity;
          }
          material.needsUpdate = true;
        }
      }
    });
  }, [model, selectedPart]);

  useEffect(
    () => () => {
      model.traverse((child) => {
        if (!child.isMesh) return;
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        for (const material of materials) material.dispose();
      });
    },
    [model]
  );

  const handleClick = (event) => {
    if (!onSelectPart) return;
    event.stopPropagation();
    const material = Array.isArray(event.object?.material) ? event.object.material[0] : event.object?.material;
    const part =
      event.object?.userData?.part ||
      material?.userData?.part ||
      resolvePart(material?.name, event.object?.name);
    if (part) onSelectPart(part);
  };

  return (
    <primitive
      object={model}
      onClick={handleClick}
      onPointerOver={onSelectPart ? () => { document.body.style.cursor = 'pointer'; } : undefined}
      onPointerOut={onSelectPart ? () => { document.body.style.cursor = ''; } : undefined}
    />
  );
}
