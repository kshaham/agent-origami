import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PAPER_COLORS, PIECE_ACCENT_COLORS } from '@/data/cranePieceGeometry';

function buildGeometry(vertices) {
  const geo = new THREE.BufferGeometry();
  const flatVerts = [];
  const indices = [];

  for (const v of vertices) {
    flatVerts.push(v[0], v[1], v[2]);
  }

  // Fan triangulation from vertex 0
  for (let i = 1; i < vertices.length - 1; i++) {
    indices.push(0, i, i + 1);
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(flatVerts, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function CranePiece({
  pieceId,
  definition,
  foldProgress,
  isActive,
  isLightMode,
}) {
  const groupRef = useRef();
  const frontMatRef = useRef();
  const backMatRef = useRef();
  const currentFold = useRef(0);

  const { vertices, foldAxis, foldOrigin, foldAngle } = definition;

  const geometry = useMemo(() => buildGeometry(vertices), [vertices]);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  const colors = isLightMode ? PAPER_COLORS.light : PAPER_COLORS.dark;
  const accentColor = PIECE_ACCENT_COLORS[pieceId];

  // Smooth fold animation via exponential lerp
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const target = foldProgress * foldAngle * (Math.PI / 180);
    currentFold.current += (target - currentFold.current) * (1 - Math.exp(-3 * delta));

    // Small epsilon to avoid jitter
    if (Math.abs(target - currentFold.current) < 0.0001) {
      currentFold.current = target;
    }

    const axis = new THREE.Vector3(...foldAxis).normalize();
    const origin = new THREE.Vector3(...foldOrigin);

    // Reset transform, then apply pivot rotation
    groupRef.current.position.set(0, 0, 0);
    groupRef.current.rotation.set(0, 0, 0);

    // Translate to origin, rotate, translate back
    const q = new THREE.Quaternion().setFromAxisAngle(axis, currentFold.current);
    groupRef.current.position.copy(origin).applyQuaternion(q).sub(origin).negate();
    // Negate to get: position = origin - rotate(origin) => effectively pivoting around origin
    groupRef.current.position.set(
      origin.x - (origin.x * Math.cos(currentFold.current) + (axis.y * origin.z - axis.z * origin.y) * Math.sin(currentFold.current)),
      0,
      0
    );

    // Use simpler approach: set quaternion directly
    groupRef.current.position.set(0, 0, 0);
    groupRef.current.quaternion.identity();

    // Move to pivot point, rotate, move back
    const pivotMatrix = new THREE.Matrix4();
    const toPivot = new THREE.Matrix4().makeTranslation(-origin.x, -origin.y, -origin.z);
    const rotation = new THREE.Matrix4().makeRotationAxis(axis, currentFold.current);
    const fromPivot = new THREE.Matrix4().makeTranslation(origin.x, origin.y, origin.z);
    pivotMatrix.multiplyMatrices(fromPivot, rotation);
    pivotMatrix.multiply(toPivot);

    groupRef.current.matrixAutoUpdate = false;
    groupRef.current.matrix.copy(pivotMatrix);

    // Active glow emissive
    if (frontMatRef.current) {
      const emissiveIntensity = isActive ? 0.15 : 0;
      frontMatRef.current.emissiveIntensity +=
        (emissiveIntensity - frontMatRef.current.emissiveIntensity) * (1 - Math.exp(-5 * delta));
    }
  });

  return (
    <group ref={groupRef}>
      {/* Front face */}
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          ref={frontMatRef}
          color={colors.front}
          roughness={0.8}
          metalness={0.02}
          side={THREE.FrontSide}
          emissive={accentColor}
          emissiveIntensity={0}
        />
      </mesh>

      {/* Back face */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          ref={backMatRef}
          color={colors.back}
          roughness={0.9}
          metalness={0.01}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Edge outlines (crease lines) */}
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial
          color={isActive ? accentColor : (isLightMode ? '#C4B5A3' : '#4A4440')}
          linewidth={1}
          transparent
          opacity={isActive ? 0.7 : 0.3}
        />
      </lineSegments>
    </group>
  );
}
