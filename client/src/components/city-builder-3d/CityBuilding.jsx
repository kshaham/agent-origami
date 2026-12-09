import { useRef, useState, useEffect, useCallback, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BUILDING_COMPONENTS } from './BuildingModels';

// Y offset to place models on top of the grid (models are centered at origin)
const MODEL_Y_OFFSET = 0.8;

function CityBuildingInner({
  building,
  isSelected = false,
  isConnectionMode = false,
  isPreview = false,
  onClick,
  onDelete,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [showDeleteButton, setShowDeleteButton] = useState(false);

  // Spring-physics drop-in animation
  const dropRef = useRef(isPreview ? 0 : 3); // Start 3 units above
  const velocityRef = useRef(0);
  const dropDoneRef = useRef(isPreview); // Track when drop animation is complete

  // Track hover state for both mesh and button
  const isOverMesh = useRef(false);
  const isOverButton = useRef(false);
  const hideTimeoutRef = useRef(null);

  const BuildingComponent = BUILDING_COMPONENTS[building.blockId];

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  // Update hover and delete button visibility based on hover states
  const updateHoverState = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    const isHovering = isOverMesh.current || isOverButton.current;

    if (isHovering && !isPreview) {
      setHovered(true);
      if (!isConnectionMode) {
        setShowDeleteButton(true);
      }
    } else {
      // Delay hiding to allow mouse to move between elements
      hideTimeoutRef.current = setTimeout(() => {
        if (!isOverMesh.current && !isOverButton.current) {
          setHovered(false);
          setShowDeleteButton(false);
        }
      }, 150);
    }
  }, [isPreview, isConnectionMode]);

  // Combined animation frame: spring drop-in + hover/selection
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!isPreview) {
      const baseY = building.position.y + MODEL_Y_OFFSET;

      // Spring physics for drop-in
      if (!dropDoneRef.current) {
        if (dropRef.current > 0.01) {
          velocityRef.current += -dropRef.current * 20 * delta; // spring force
          velocityRef.current *= 0.92; // damping
          dropRef.current += velocityRef.current * delta;
          if (dropRef.current < 0) {
            dropRef.current = 0;
            velocityRef.current = 0;
          }
          groupRef.current.position.y = baseY + dropRef.current;
        } else {
          dropRef.current = 0;
          dropDoneRef.current = true;
          groupRef.current.position.y = baseY;
        }
      } else {
        // Subtle floating for selected buildings (only after drop-in completes)
        if (isSelected) {
          groupRef.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 3) * 0.05;
        } else {
          groupRef.current.position.y = baseY;
        }
      }

      // Scale on hover
      const targetScale = hovered ? 1.1 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  if (!BuildingComponent) {
    console.warn(`No building component found for blockId: ${building.blockId}`);
    return null;
  }

  const handlePointerOver = (e) => {
    if (isPreview) return;
    e.stopPropagation();
    isOverMesh.current = true;
    updateHoverState();
    document.body.style.cursor = isConnectionMode ? 'crosshair' : 'pointer';
  };

  const handlePointerOut = (e) => {
    if (isPreview) return;
    e.stopPropagation();
    isOverMesh.current = false;
    updateHoverState();
    document.body.style.cursor = 'default';
  };

  const handleButtonMouseEnter = () => {
    isOverButton.current = true;
    updateHoverState();
  };

  const handleButtonMouseLeave = () => {
    isOverButton.current = false;
    updateHoverState();
  };

  const handleClick = (e) => {
    if (isPreview) return;
    e.stopPropagation();
    if (onClick) onClick();
  };

  return (
    <group
      ref={groupRef}
      position={[building.position.x, building.position.y + MODEL_Y_OFFSET + (isPreview ? 0 : 3), building.position.z]}
      scale={isPreview ? 0.9 : 1}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Click target - ensures clicks are always detected */}
      <mesh
        position={[0, 0.5, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={[1.8, 2.5, 1.8]} />
        <meshBasicMaterial transparent opacity={0.001} depthWrite={false} />
      </mesh>

      {/* Building model */}
      <BuildingComponent
        color={building.color}
        colorDark={building.colorDark}
        scale={0.8}
      />

      {/* Selection ring */}
      {isSelected && !isPreview && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.85, 0.95, 32]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.8} />
        </mesh>
      )}

      {/* Glow aura on selected buildings */}
      {isSelected && !isPreview && (
        <pointLight position={[0, 1.5, 0]} intensity={0.5} color={building.color || '#fbbf24'} distance={4} />
      )}

      {/* Hover highlight */}
      {hovered && !isPreview && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 0.88, 32]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Preview opacity */}
      {isPreview && (
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshBasicMaterial color={building.color} transparent opacity={0.15} />
        </mesh>
      )}

      {/* Label */}
      {!isPreview && (
        <Html
          position={[0, 1.8, 0]}
          center
          distanceFactor={15}
          occlude={false}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div
            className={`px-2 py-1 rounded-lg text-center whitespace-nowrap transition-all ${
              isSelected ? 'scale-110' : ''
            }`}
            style={{
              background: `linear-gradient(135deg, ${building.color}ee, ${building.colorDark}ee)`,
              boxShadow: isSelected ? `0 0 10px ${building.color}` : 'none',
            }}
          >
            <div className="text-xs font-bold text-white">{building.icon} {building.name}</div>
            <div className="text-[10px] text-white/80">{building.description}</div>
          </div>
        </Html>
      )}

      {/* Delete button (on hover) */}
      {showDeleteButton && onDelete && (
        <Html position={[1, 1.2, 0]} center>
          <div
            onMouseEnter={handleButtonMouseEnter}
            onMouseLeave={handleButtonMouseLeave}
            style={{ padding: '12px', pointerEvents: 'auto' }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onDelete();
              }}
              className="w-8 h-8 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg transition-all hover:scale-125 border-2 border-white"
              style={{ cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>
        </Html>
      )}

      {/* Connection mode indicator */}
      {isConnectionMode && !isPreview && (
        <mesh position={[0, 1.6, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial
            color={isSelected ? '#22c55e' : '#60a5fa'}
            transparent
            opacity={0.9}
          />
        </mesh>
      )}
    </group>
  );
}

const CityBuilding = memo(CityBuildingInner, (prev, next) => {
  return (
    prev.building.id === next.building.id &&
    prev.building.position === next.building.position &&
    prev.isSelected === next.isSelected &&
    prev.isConnectionMode === next.isConnectionMode &&
    prev.isPreview === next.isPreview
  );
});

export default CityBuilding;
