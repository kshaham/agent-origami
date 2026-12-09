import { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * ParticleAnimal — renders a GLB model as a breathing particle cloud.
 *
 * Props:
 *   modelPath  — path to GLB file (from MODEL_PATHS)
 *   color      — hex string for particle color (matches origami tile image)
 *   scale      — model scale before sampling (default 1)
 *   size       — particle dot size (default 0.02)
 *   breathe    — breathing amplitude 0-1 (default 0.3)
 *   pulse      — trigger a pulse event (boolean, resets after animation)
 *   pulseScale — how far particles expand on pulse (default 0.15)
 *   opacity    — particle opacity (default 0.85)
 *   rotateSpeed — Y rotation speed (default 0.15)
 */
const ParticleAnimal = memo(function ParticleAnimal({
  modelPath,
  color = '#ffffff',
  scale = 1,
  size = 0.02,
  breathe = 0.3,
  pulse = false,
  pulseScale = 0.15,
  opacity = 0.85,
  rotateSpeed = 0.15,
  flap = 0,
  flapAxis = 'auto',
  additiveBlending = true,
}) {
  const { scene } = useGLTF(modelPath);
  const pointsRef = useRef();
  const groupRef = useRef();
  const pulseRef = useRef(0);
  const prevPulse = useRef(false);

  // Extract vertex positions from all meshes in the GLB
  const { positions, restPositions, count, wingAxis, wingCenter, wingRange, wingThreshold } = useMemo(() => {
    const allVertices = [];

    scene.traverse((child) => {
      if (child.isMesh && child.geometry) {
        const geo = child.geometry.clone();

        // Apply mesh world transform so vertices are in correct positions
        geo.applyMatrix4(child.matrixWorld);

        const posAttr = geo.getAttribute('position');
        if (posAttr) {
          for (let i = 0; i < posAttr.count; i++) {
            allVertices.push(
              posAttr.getX(i) * scale,
              posAttr.getY(i) * scale,
              posAttr.getZ(i) * scale
            );
          }
        }
        geo.dispose();
      }
    });

    // If too many vertices, downsample for performance
    const maxParticles = 8000;
    let finalVertices = allVertices;
    if (allVertices.length / 3 > maxParticles) {
      const step = Math.ceil(allVertices.length / 3 / maxParticles);
      const sampled = [];
      for (let i = 0; i < allVertices.length; i += step * 3) {
        sampled.push(allVertices[i], allVertices[i + 1], allVertices[i + 2]);
      }
      finalVertices = sampled;
    }

    const count = finalVertices.length / 3;
    const positions = new Float32Array(finalVertices);
    const restPositions = new Float32Array(finalVertices);

    // Compute centroid and detect wing axis automatically
    // Wings are on whichever horizontal axis (X or Z) has the widest spread
    let sumX = 0, sumY = 0, sumZ = 0;
    for (let i = 0; i < count; i++) {
      sumX += finalVertices[i * 3];
      sumY += finalVertices[i * 3 + 1];
      sumZ += finalVertices[i * 3 + 2];
    }
    const cx = sumX / (count || 1);
    const cz = sumZ / (count || 1);

    let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
    for (let i = 0; i < count; i++) {
      const x = finalVertices[i * 3];
      const z = finalVertices[i * 3 + 2];
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (z < zMin) zMin = z;
      if (z > zMax) zMax = z;
    }
    const xRange = xMax - xMin || 1;
    const zRange = zMax - zMin || 1;

    // Wings axis: use prop override or auto-detect (wider horizontal spread)
    const wingAxis = flapAxis !== 'auto' ? flapAxis : (xRange >= zRange ? 'x' : 'z');
    const wingRange = wingAxis === 'x' ? xRange : zRange;
    const wingCenter = wingAxis === 'x' ? cx : cz;
    const wingThreshold = wingRange * 0.25;

    return { positions, restPositions, count, wingAxis, wingCenter, wingRange, wingThreshold };
  }, [scene, scale, flapAxis]);

  // Random offsets for each particle (for breathing variation)
  const offsets = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = Math.random() * Math.PI * 2;
    }
    return arr;
  }, [count]);

  // Detect pulse trigger
  if (pulse && !prevPulse.current) {
    pulseRef.current = 1;
  }
  prevPulse.current = pulse;

  useFrame((state, delta) => {
    if (!pointsRef.current || !groupRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes.position;

    // Decay pulse
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 2.5);
    }

    const pulseAmount = pulseRef.current * pulseScale;

    // Breathing morph: expand/contract from center
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const rx = restPositions[i3];
      const ry = restPositions[i3 + 1];
      const rz = restPositions[i3 + 2];

      // Distance from center for breathing
      const dist = Math.sqrt(rx * rx + ry * ry + rz * rz) || 0.001;
      const nx = rx / dist;
      const ny = ry / dist;
      const nz = rz / dist;

      // Breathing: sinusoidal expansion along normal from center
      const breatheAmount = Math.sin(time * 1.2 + offsets[i]) * breathe * 0.03;

      // Pulse: brief outward burst
      const pulseBurst = pulseAmount * (0.5 + Math.random() * 0.5);

      posAttr.array[i3] = rx + nx * (breatheAmount + pulseBurst);
      posAttr.array[i3 + 1] = ry + ny * (breatheAmount + pulseBurst);
      posAttr.array[i3 + 2] = rz + nz * (breatheAmount + pulseBurst);

      // Wing flapping: only outer particles on the wing axis move
      if (flap > 0) {
        const wingVal = wingAxis === 'x' ? rx : rz;
        const dw = Math.abs(wingVal - wingCenter);
        if (dw > wingThreshold) {
          const maxWing = wingRange * 0.5 - wingThreshold;
          const wingProgress = Math.min(1, (dw - wingThreshold) / (maxWing || 1));
          const wingCurve = wingProgress * wingProgress;
          const flapAngle = Math.sin(time * 8) * flap * 0.8;
          posAttr.array[i3 + 1] += dw * flapAngle * wingCurve;
        }
      }
    }

    posAttr.needsUpdate = true;

    // Gentle Y rotation
    groupRef.current.rotation.y += delta * rotateSpeed;

    // Gentle float
    groupRef.current.position.y = Math.sin(time * 0.6) * 0.05;
  });

  const threeColor = useMemo(() => new THREE.Color(color), [color]);

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={threeColor}
          size={size}
          sizeAttenuation
          transparent
          opacity={opacity}
          depthWrite={false}
          blending={additiveBlending ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
    </group>
  );
});

export default ParticleAnimal;
