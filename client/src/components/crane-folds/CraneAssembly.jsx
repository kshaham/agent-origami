import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import CranePiece from './CranePiece';
import FoldParticles from './FoldParticles';
import {
  PIECE_IDS,
  PIECE_DEFINITIONS,
  STEP_FOLD_STATES,
  STEP_ACTIVE_PIECES,
} from '@/data/cranePieceGeometry';

const MODEL_PATH = '/attached_assets/3d_models/origami-crane-3d-transformed.glb';

const wingFlapVertexShader = `
  uniform float uTime;
  uniform float uFlapIntensity;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float distFromCenterX = abs(pos.x);
    float distFromCenterZ = abs(pos.z);
    float wingThreshold = 0.15;
    float headExclusionZone = 0.4;
    bool isWingArea = distFromCenterX > wingThreshold && distFromCenterZ < headExclusionZone;

    if (isWingArea) {
      float wingFactor = smoothstep(wingThreshold, 1.0, distFromCenterX);
      float headFade = 1.0 - smoothstep(0.2, headExclusionZone, distFromCenterZ);
      wingFactor *= headFade;

      float primaryFlap = sin(uTime * 4.0) * wingFactor * uFlapIntensity * 0.4;
      float secondaryFlap = sin(uTime * 4.0 + 0.5) * wingFactor * 0.1;

      pos.y += primaryFlap;
      pos.z += secondaryFlap * sign(pos.x);

      float expansion = sin(uTime * 4.0) * 0.05 * wingFactor;
      pos.x += expansion * sign(pos.x);
    }

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const wingFlapFragmentShader = `
  uniform sampler2D uTexture;
  uniform bool uHasTexture;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec3 baseColor;
    if (uHasTexture) {
      baseColor = texture2D(uTexture, vUv).rgb;
    } else {
      baseColor = uColor;
    }

    float glow = 0.05 * sin(uTime * 2.0) + 0.05;
    vec3 glowColor = vec3(0.54, 0.36, 0.84);
    vec3 finalColor = baseColor + glowColor * glow;

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;

function GLBCraneReveal({ visible }) {
  const { nodes } = useGLTF(MODEL_PATH);
  const materialRef = useRef();
  const opacityRef = useRef(0);

  const shaderMaterial = useMemo(() => {
    const originalMaterial = nodes.geometry_0.material;
    const hasTexture = !!originalMaterial?.map;

    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFlapIntensity: { value: 0 },
        uTexture: { value: originalMaterial?.map || null },
        uHasTexture: { value: hasTexture },
        uColor: { value: new THREE.Color(originalMaterial?.color || 0x88ccff) },
        uOpacity: { value: 0 },
      },
      vertexShader: wingFlapVertexShader,
      fragmentShader: wingFlapFragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
    });
  }, [nodes]);

  useFrame((state, delta) => {
    if (!shaderMaterial) return;
    shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;

    // Fade in/out + ramp flap intensity
    const targetOpacity = visible ? 1 : 0;
    const targetFlap = visible ? 2 : 0;

    opacityRef.current += (targetOpacity - opacityRef.current) * (1 - Math.exp(-2 * delta));
    shaderMaterial.uniforms.uOpacity.value = opacityRef.current;

    const currentFlap = shaderMaterial.uniforms.uFlapIntensity.value;
    shaderMaterial.uniforms.uFlapIntensity.value +=
      (targetFlap - currentFlap) * (1 - Math.exp(-1.5 * delta));
  });

  // Scale animation
  const groupRef = useRef();
  const scaleRef = useRef(0.8);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = visible ? 1 : 0.8;
    scaleRef.current += (targetScale - scaleRef.current) * (1 - Math.exp(-2 * delta));
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={groupRef}>
      <mesh
        geometry={nodes.geometry_0.geometry}
        material={shaderMaterial}
        castShadow
        receiveShadow
      />
    </group>
  );
}

function CelebrationParticles({ visible }) {
  const ref = useRef();
  const count = 50;

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 5;
      p[i * 3 + 1] = Math.random() * 3 - 0.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current || !visible) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(t * 0.2 + i * 0.5) * delta * 0.03;
      arr[i * 3 + 1] += delta * 0.02;
      arr[i * 3 + 2] += Math.cos(t * 0.15 + i * 0.7) * delta * 0.025;

      if (arr[i * 3 + 1] > 3) arr[i * 3 + 1] = -0.5;
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#8b5cf6"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

const ALL_PIECE_IDS = Object.values(PIECE_IDS);

export default function CraneAssembly({ step, isLightMode }) {
  const isRevealStep = step === 9;
  const foldStates = STEP_FOLD_STATES[step] || STEP_FOLD_STATES[0];
  const activePieces = STEP_ACTIVE_PIECES[step] || [];

  // Track piece visibility for crossfade
  const [piecesVisible, setPiecesVisible] = useState(true);

  useEffect(() => {
    if (isRevealStep) {
      const timer = setTimeout(() => setPiecesVisible(false), 300);
      return () => clearTimeout(timer);
    }
    setPiecesVisible(true);
  }, [isRevealStep]);

  // Fade opacity for geometric pieces
  const piecesGroupRef = useRef();
  const piecesOpacity = useRef(1);

  useFrame((_, delta) => {
    if (!piecesGroupRef.current) return;
    const target = isRevealStep ? 0 : 1;
    piecesOpacity.current += (target - piecesOpacity.current) * (1 - Math.exp(-2 * delta));

    // Update all descendant materials' opacity
    piecesGroupRef.current.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.transparent = true;
        child.material.opacity = piecesOpacity.current;
      }
      if (child.isLineSegments && child.material) {
        child.material.opacity = piecesOpacity.current * (child.material.userData?.baseOpacity || 0.3);
      }
    });
  });

  return (
    <group>
      {/* Geometric crane pieces */}
      <group ref={piecesGroupRef}>
        {ALL_PIECE_IDS.map((id) => (
          <CranePiece
            key={id}
            pieceId={id}
            definition={PIECE_DEFINITIONS[id]}
            foldProgress={foldStates[id]}
            isActive={activePieces.includes(id)}
            isLightMode={isLightMode}
          />
        ))}
      </group>

      {/* Fold particles at active edges */}
      {!isRevealStep && (
        <FoldParticles activePieceIds={activePieces} />
      )}

      {/* GLB crane for final reveal */}
      <GLBCraneReveal visible={isRevealStep} />

      {/* Celebration particles for step 9 */}
      <CelebrationParticles visible={isRevealStep} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
