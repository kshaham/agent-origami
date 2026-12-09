import { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Tube } from '@react-three/drei';
import * as THREE from 'three';

// Connection type visual config
const CONNECTION_TYPE_CONFIG = {
  data: {
    particleColor: '#fbbf24',
    tubeRadius: 0.06,
    innerRadius: 0.03,
    glowOpacity: 0.2,
    pulsingGlow: false,
  },
  control: {
    particleColor: '#22d3ee', // cyan
    tubeRadius: 0.04,
    innerRadius: 0.02,
    glowOpacity: 0.2,
    pulsingGlow: false,
  },
  safety: {
    particleColor: '#f97316', // orange
    tubeRadius: 0.06,
    innerRadius: 0.03,
    glowOpacity: 0.2,
    pulsingGlow: true,
  },
};

// Animated particles along the connection
function ParticleFlow({ curve, color, count = 8 }) {
  const particlesRef = useRef();
  const progressRef = useRef(
    Array(count).fill(0).map((_, i) => i / count)
  );

  // Create positions buffer
  const positions = useMemo(() => new Float32Array(count * 3), [count]);

  useFrame((state, delta) => {
    if (!particlesRef.current) return;

    const positionsArray = particlesRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      // Update progress along curve
      progressRef.current[i] = (progressRef.current[i] + delta * 0.4) % 1;

      // Get position on curve
      const point = curve.getPoint(progressRef.current[i]);
      positionsArray[i * 3] = point.x;
      positionsArray[i * 3 + 1] = point.y;
      positionsArray[i * 3 + 2] = point.z;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color={color}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        sizeAttenuation={true}
      />
    </points>
  );
}

function ConnectionPipeInner({ start, end, color, type = 'data' }) {
  const outerTubeRef = useRef();
  const mainTubeRef = useRef();
  const innerTubeRef = useRef();
  const pulseRef = useRef(1.5); // Start at 1.5 scale, decay to 1
  const config = CONNECTION_TYPE_CONFIG[type] || CONNECTION_TYPE_CONFIG.data;

  // Create curved path between buildings
  const curve = useMemo(() => {
    const startVec = new THREE.Vector3(start.x, start.y + 0.8, start.z);
    const endVec = new THREE.Vector3(end.x, end.y + 0.8, end.z);

    // Calculate distance for curve height
    const distance = startVec.distanceTo(endVec);
    const midHeight = Math.max(1.5, distance * 0.3);

    // Create control points for smooth curve
    const midPoint = new THREE.Vector3(
      (startVec.x + endVec.x) / 2,
      Math.max(startVec.y, endVec.y) + midHeight,
      (startVec.z + endVec.z) / 2
    );

    return new THREE.CatmullRomCurve3([startVec, midPoint, endVec]);
  }, [start, end]);

  // Generate tube geometry
  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 32, config.tubeRadius, 8, false);
  }, [curve, config.tubeRadius]);

  // Compute direction from start to end for arrow cone orientation
  const direction = useMemo(() => {
    const dir = new THREE.Vector3(end.x - start.x, 0, end.z - start.z).normalize();
    return dir;
  }, [start, end]);

  // Cone rotation to point in flow direction
  const coneRotation = useMemo(() => {
    const angle = Math.atan2(direction.x, direction.z);
    return [0, angle, 0];
  }, [direction]);

  // Pulse animation for new connections + safety glow pulsing
  useFrame((state, delta) => {
    if (pulseRef.current > 1.01) {
      pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 1, delta * 3);
      const s = pulseRef.current;
      if (outerTubeRef.current) outerTubeRef.current.scale.set(s, s, s);
      if (mainTubeRef.current) mainTubeRef.current.scale.set(s, s, s);
      if (innerTubeRef.current) innerTubeRef.current.scale.set(s, s, s);
    }
    // Pulsing opacity for safety connections
    if (config.pulsingGlow && outerTubeRef.current) {
      const t = state.clock.getElapsedTime();
      outerTubeRef.current.material.opacity = 0.15 + Math.sin(t * 3) * 0.15;
    }
  });

  return (
    <group>
      {/* Outer glow tube */}
      <mesh ref={outerTubeRef} geometry={tubeGeometry}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={config.glowOpacity}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main tube */}
      <mesh ref={mainTubeRef} geometry={tubeGeometry}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.7}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      {/* Inner bright core */}
      <mesh ref={innerTubeRef}>
        <tubeGeometry args={[curve, 32, config.innerRadius, 8, false]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Animated particles */}
      <ParticleFlow curve={curve} color={config.particleColor} count={10} />

      {/* Connection point spheres */}
      <mesh position={[start.x, start.y + 0.8, start.z]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[end.x, end.y + 0.8, end.z]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Directional arrow at target end */}
      <mesh position={[end.x, end.y + 0.8, end.z]} rotation={coneRotation}>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color={color || '#fbbf24'} emissive={color || '#fbbf24'} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

const ConnectionPipe = memo(ConnectionPipeInner, (prev, next) => {
  return (
    prev.start === next.start &&
    prev.end === next.end &&
    prev.color === next.color &&
    prev.type === next.type
  );
});

export default ConnectionPipe;
