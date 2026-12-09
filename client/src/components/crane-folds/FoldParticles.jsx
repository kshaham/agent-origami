import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PIECE_DEFINITIONS, PIECE_ACCENT_COLORS } from '@/data/cranePieceGeometry';

const PARTICLE_COUNT = 20;

export default function FoldParticles({ activePieceIds }) {
  const ref = useRef();
  const timeRef = useRef(0);

  // Compute center of active pieces' fold origins for particle emission
  const { center, color } = useMemo(() => {
    if (!activePieceIds || activePieceIds.length === 0) {
      return { center: [0, 0.5, 0], color: '#94a3b8' };
    }

    let cx = 0, cy = 0, cz = 0;
    let count = 0;
    for (const id of activePieceIds) {
      const def = PIECE_DEFINITIONS[id];
      if (def) {
        cx += def.foldOrigin[0];
        cy += def.foldOrigin[1];
        cz += def.foldOrigin[2];
        count++;
      }
    }
    if (count > 0) {
      cx /= count;
      cy /= count;
      cz /= count;
    }

    const primaryColor = PIECE_ACCENT_COLORS[activePieceIds[0]] || '#94a3b8';
    return { center: [cx, cy + 0.3, cz], color: primaryColor };
  }, [activePieceIds]);

  const positions = useMemo(() => {
    const p = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      p[i * 3] = center[0] + (Math.random() - 0.5) * 0.8;
      p[i * 3 + 1] = center[1] + Math.random() * 0.5;
      p[i * 3 + 2] = center[2] + (Math.random() - 0.5) * 0.8;
    }
    return p;
  }, [center]);

  const isVisible = activePieceIds && activePieceIds.length > 0;

  useFrame((_, delta) => {
    if (!ref.current || !isVisible) return;
    timeRef.current += delta;
    const t = timeRef.current;
    const arr = ref.current.geometry.attributes.position.array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] += Math.sin(t * 0.8 + i * 1.3) * delta * 0.08;
      arr[i * 3 + 1] += delta * 0.15;
      arr[i * 3 + 2] += Math.cos(t * 0.6 + i * 0.9) * delta * 0.06;

      // Reset particles that float too high
      if (arr[i * 3 + 1] > center[1] + 1.5) {
        arr[i * 3] = center[0] + (Math.random() - 0.5) * 0.6;
        arr[i * 3 + 1] = center[1];
        arr[i * 3 + 2] = center[2] + (Math.random() - 0.5) * 0.6;
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  if (!isVisible) return null;

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
