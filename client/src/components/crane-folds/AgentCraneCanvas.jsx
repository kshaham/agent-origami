import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import CraneAssembly from './CraneAssembly';
import { STEP_CAMERA, STEP_ACCENT_COLORS } from '@/data/cranePieceGeometry';

// Animated camera that lerps position/lookAt per step
function AnimatedCamera({ step }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const config = STEP_CAMERA[step] || STEP_CAMERA[0];
    targetPos.current.set(...config.position);
    targetLookAt.current.set(...config.lookAt);

    // Smooth lerp
    const factor = 1 - Math.exp(-2.5 * delta);
    camera.position.lerp(targetPos.current, factor);
    currentLookAt.current.lerp(targetLookAt.current, factor);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

// Floating ambient dust particles
function AmbientDust({ isLightMode }) {
  const ref = useRef();
  const count = 30;

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 8;
      p[i * 3 + 1] = Math.random() * 4 - 0.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(t * 0.1 + i * 0.8) * delta * 0.02;
      arr[i * 3 + 1] += delta * 0.008 + Math.sin(t * 0.15 + i) * delta * 0.005;
      arr[i * 3 + 2] += Math.cos(t * 0.12 + i * 0.6) * delta * 0.015;

      if (arr[i * 3 + 1] > 4) {
        arr[i * 3 + 1] = -0.5;
        arr[i * 3] = (Math.random() - 0.5) * 8;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
  });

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
        size={0.015}
        color={isLightMode ? '#C4B5A3' : '#6B6560'}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// Ground plane
function GroundPlane({ isLightMode }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial
        color={isLightMode ? '#E8DDD0' : '#2A2520'}
        roughness={0.95}
        metalness={0}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

// Accent point light that changes color per step
function AccentLight({ step }) {
  const lightRef = useRef();
  const currentColor = useRef(new THREE.Color());

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    const targetColor = new THREE.Color(STEP_ACCENT_COLORS[step] || '#94a3b8');
    currentColor.current.lerp(targetColor, 1 - Math.exp(-3 * delta));
    lightRef.current.color.copy(currentColor.current);
  });

  return (
    <pointLight
      ref={lightRef}
      position={[0, 2.5, 0]}
      intensity={0.8}
      distance={8}
      color={STEP_ACCENT_COLORS[step]}
    />
  );
}

// Auto-rotate controls for step 9
function SceneControls({ step }) {
  const isReveal = step === 9;

  return (
    <OrbitControls
      autoRotate={isReveal}
      autoRotateSpeed={1.5}
      enableDamping
      dampingFactor={0.05}
      enableZoom={false}
      enablePan={false}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 1.5}
      enabled={isReveal}
    />
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshBasicMaterial color="#3D3530" wireframe opacity={0.3} transparent />
    </mesh>
  );
}

export default function AgentCraneCanvas({ step, isLightMode }) {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{
          position: STEP_CAMERA[0].position,
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        style={{ background: 'transparent', touchAction: 'none' }}
        gl={{ alpha: true, antialias: true, powerPreference: 'default' }}
      >
        <Suspense fallback={<LoadingFallback />}>
          {/* Camera animation */}
          <AnimatedCamera step={step} />

          {/* Lighting */}
          <ambientLight intensity={isLightMode ? 0.6 : 0.35} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={isLightMode ? 1.0 : 0.6}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight
            position={[-3, 4, -3]}
            intensity={0.15}
          />
          <AccentLight step={step} />

          {/* Environment */}
          <Environment preset={isLightMode ? 'city' : 'night'} />

          {/* Ground */}
          <GroundPlane isLightMode={isLightMode} />

          {/* Crane assembly */}
          <CraneAssembly step={step} isLightMode={isLightMode} />

          {/* Ambient dust */}
          <AmbientDust isLightMode={isLightMode} />

          {/* Controls (auto-rotate on step 9 only) */}
          <SceneControls step={step} />

          {/* Post-processing */}
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.7}
              luminanceSmoothing={0.9}
              intensity={isLightMode ? 0.4 : 0.8}
              radius={0.5}
            />
            <Vignette
              eskil={false}
              offset={0.1}
              darkness={isLightMode ? 0.3 : 0.5}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
