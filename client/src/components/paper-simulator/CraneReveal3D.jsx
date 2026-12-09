import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';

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

function CraneModel() {
  const { nodes } = useGLTF(MODEL_PATH);
  const groupRef = useRef();
  const scaleRef = useRef(0.01);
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
    if (!shaderMaterial || !groupRef.current) return;

    shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;

    // Ramp up opacity and flap intensity
    opacityRef.current += (1 - opacityRef.current) * (1 - Math.exp(-2 * delta));
    shaderMaterial.uniforms.uOpacity.value = opacityRef.current;

    const currentFlap = shaderMaterial.uniforms.uFlapIntensity.value;
    shaderMaterial.uniforms.uFlapIntensity.value +=
      (2 - currentFlap) * (1 - Math.exp(-1.5 * delta));

    // Scale in
    scaleRef.current += (1 - scaleRef.current) * (1 - Math.exp(-2 * delta));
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

function CelebrationParticles() {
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
        color="#8b5cf6"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function CraneReveal3D({ isLightMode }) {
  return (
    <Canvas
      shadows
      camera={{ position: [3, 2, 3], fov: 45, near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        {/* Lighting */}
        <ambientLight intensity={isLightMode ? 0.6 : 0.35} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={isLightMode ? 1.0 : 0.6}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-3, 4, -3]} intensity={0.15} />
        <pointLight
          position={[0, 2.5, 0]}
          color="#8b5cf6"
          intensity={0.8}
          distance={8}
        />

        {/* Environment */}
        <Environment preset={isLightMode ? 'city' : 'night'} />

        {/* Crane model */}
        <CraneModel />

        {/* Celebration particles */}
        <CelebrationParticles />

        {/* Controls */}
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

useGLTF.preload(MODEL_PATH);
