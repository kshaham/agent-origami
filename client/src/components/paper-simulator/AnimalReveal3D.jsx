import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';

function AnimalModel({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef();
  const scaleRef = useRef(0.01);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    scaleRef.current += (1 - scaleRef.current) * (1 - Math.exp(-2 * delta));
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

function CelebrationParticles({ color = '#8b5cf6' }) {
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
    if (!ref.current) return;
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
        color={color}
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function AnimalReveal3D({ isLightMode, modelPath, accentColor }) {
  return (
    <Canvas
      shadows
      camera={{ position: [3, 2, 3], fov: 45, near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={isLightMode ? 0.6 : 0.35} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={isLightMode ? 1.0 : 0.6}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-3, 4, -3]} intensity={0.15} />

        <Environment preset={isLightMode ? 'city' : 'night'} />

        <AnimalModel modelPath={modelPath} />
        <CelebrationParticles color={accentColor || '#8b5cf6'} />

        <OrbitControls
          autoRotate
          autoRotateSpeed={1.5}
          enableDamping
          dampingFactor={0.05}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Suspense>
    </Canvas>
  );
}
