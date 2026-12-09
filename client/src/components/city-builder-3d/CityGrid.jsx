import { useRef, useState, useCallback, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';

export default function CityGrid({ config, onHover, onClick, isLightMode, selectedBlock }) {
  const planeRef = useRef();
  const { camera, raycaster, pointer } = useThree();
  const [hoveredCell, setHoveredCell] = useState(null);

  const gridSize = config.size * config.cellSize;
  const halfGrid = gridSize / 2;

  // Create grid cell highlights
  const cellHighlights = useMemo(() => {
    const highlights = [];
    for (let row = 0; row < config.size; row++) {
      for (let col = 0; col < config.size; col++) {
        highlights.push({
          row,
          col,
          x: col * config.cellSize - halfGrid + config.cellSize / 2,
          z: row * config.cellSize - halfGrid + config.cellSize / 2,
        });
      }
    }
    return highlights;
  }, [config, halfGrid]);

  // Handle pointer movement for hover
  const handlePointerMove = useCallback((event) => {
    if (!selectedBlock) {
      setHoveredCell(null);
      onHover(null, null);
      return;
    }

    event.stopPropagation();

    const point = event.point;

    // Calculate grid cell
    const col = Math.floor((point.x + halfGrid) / config.cellSize);
    const row = Math.floor((point.z + halfGrid) / config.cellSize);

    // Check bounds
    if (col < 0 || col >= config.size || row < 0 || row >= config.size) {
      setHoveredCell(null);
      onHover(null, null);
      return;
    }

    // Calculate snapped position
    const snappedX = col * config.cellSize - halfGrid + config.cellSize / 2;
    const snappedZ = row * config.cellSize - halfGrid + config.cellSize / 2;

    const cellKey = `${row}-${col}`;
    if (hoveredCell !== cellKey) {
      setHoveredCell(cellKey);
      onHover(
        { x: snappedX, y: 0, z: snappedZ },
        { row, col }
      );
    }
  }, [selectedBlock, config, halfGrid, hoveredCell, onHover]);

  // Handle click for placement
  const handleClick = useCallback((event) => {
    if (!selectedBlock) return;

    event.stopPropagation();

    const point = event.point;

    // Calculate grid cell
    const col = Math.floor((point.x + halfGrid) / config.cellSize);
    const row = Math.floor((point.z + halfGrid) / config.cellSize);

    // Check bounds
    if (col < 0 || col >= config.size || row < 0 || row >= config.size) {
      return;
    }

    // Calculate snapped position
    const snappedX = col * config.cellSize - halfGrid + config.cellSize / 2;
    const snappedZ = row * config.cellSize - halfGrid + config.cellSize / 2;

    onClick(
      { x: snappedX, y: 0, z: snappedZ },
      { row, col }
    );
  }, [selectedBlock, config, halfGrid, onClick]);

  // Handle pointer leave
  const handlePointerLeave = useCallback(() => {
    setHoveredCell(null);
    onHover(null, null);
  }, [onHover]);

  return (
    <group>
      {/* Ground plane for interaction */}
      <mesh
        ref={planeRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        onPointerLeave={handlePointerLeave}
      >
        <planeGeometry args={[gridSize, gridSize]} />
        <meshStandardMaterial
          color={isLightMode ? '#4a5568' : '#1e293b'}
          opacity={0.3}
          transparent
        />
      </mesh>

      {/* Visual grid */}
      <Grid
        position={[0, 0, 0]}
        args={[gridSize, gridSize]}
        cellSize={config.cellSize}
        cellThickness={0.5}
        cellColor={isLightMode ? '#94a3b8' : '#475569'}
        sectionSize={config.cellSize * 2}
        sectionThickness={1}
        sectionColor={isLightMode ? '#64748b' : '#334155'}
        fadeDistance={50}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* Hover highlight */}
      {hoveredCell && selectedBlock && (
        <mesh
          position={[
            parseInt(hoveredCell.split('-')[1]) * config.cellSize - halfGrid + config.cellSize / 2,
            0.02,
            parseInt(hoveredCell.split('-')[0]) * config.cellSize - halfGrid + config.cellSize / 2,
          ]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[config.cellSize - 0.1, config.cellSize - 0.1]} />
          <meshBasicMaterial
            color="#22c55e"
            opacity={0.4}
            transparent
          />
        </mesh>
      )}

      {/* Grid boundary markers */}
      {[[-halfGrid, -halfGrid], [-halfGrid, halfGrid], [halfGrid, -halfGrid], [halfGrid, halfGrid]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.1, z]}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 8]} />
          <meshStandardMaterial color={isLightMode ? '#3b82f6' : '#60a5fa'} />
        </mesh>
      ))}
    </group>
  );
}
