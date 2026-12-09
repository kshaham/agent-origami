import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useTheme } from '@/components/theme-provider';
import * as THREE from 'three';

// Preload all 6 animal models
const MODEL_PATHS = {
  whale: '/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb',
  crane: '/attached_assets/generated_images/3d_models/crane-new/rgb/mesh_textured-transformed.glb',
  elephant: '/attached_assets/generated_images/3d_models/elephant/rgb/mesh_textured-transformed.glb',
  butterfly: '/attached_assets/generated_images/3d_models/butterfly/rgb/mesh_textured-transformed.glb',
  dog: '/attached_assets/generated_images/3d_models/dog/rgb/mesh_textured-transformed.glb',
  frog: '/attached_assets/generated_images/3d_models/frog/rgb/mesh_textured-transformed.glb',
  bug: '/attached_assets/generated_images/3d_models/bug/rgb/fly-model-transformed.glb',
};

Object.values(MODEL_PATHS).forEach((p) => useGLTF.preload(p));

export { MODEL_PATHS };

function SceneLighting({ isDark, accentColor }) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.4 : 0.7} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isDark ? 0.6 : 1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color={accentColor} distance={15} />
      <pointLight position={[3, -2, 3]} intensity={0.15} color={accentColor} distance={10} />
    </>
  );
}

function SceneBackground({ color }) {
  const { scene } = useThree();
  useEffect(() => {
    if (color) {
      scene.background = new THREE.Color(color);
    } else {
      scene.background = null;
    }
    return () => { scene.background = null; };
  }, [color, scene]);
  return null;
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshBasicMaterial color="#08312A" wireframe opacity={0.3} transparent />
    </mesh>
  );
}

export default function ActivityScene({
  children,
  accentColor = '#34d399',
  cameraPosition = [0, 1, 4],
  fov = 40,
  autoRotate = true,
  autoRotateSpeed = 1,
  className = '',
  fog,
  background,
  sceneBackground,
  customLighting = false,
}) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`h-40 sm:h-52 rounded-xl overflow-hidden mb-4 ${className}`}>
      <Canvas
        shadows
        gl={{ alpha: !background, antialias: true, powerPreference: 'default' }}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
        style={{ width: '100%', height: '100%', background: background || 'transparent' }}
      >
        <Suspense fallback={<LoadingFallback />}>
          {sceneBackground && <SceneBackground color={sceneBackground} />}
          {!customLighting && <SceneLighting isDark={isDark} accentColor={accentColor} />}
          {!sceneBackground && <Environment preset={isDark ? 'night' : 'city'} />}
          {fog}
          {children}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={autoRotateSpeed}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.8}
          />
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.8}
              luminanceSmoothing={0.9}
              intensity={isDark ? 0.4 : 0.2}
              radius={0.6}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
