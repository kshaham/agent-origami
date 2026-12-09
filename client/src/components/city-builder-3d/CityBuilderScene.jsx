import { useRef, useState, useCallback, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment, Html, Sky, Stars, Cloud, Float } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';
import CityGrid from './CityGrid';
import CityBuilding from './CityBuilding';
import ConnectionPipe from './ConnectionPipe';
import { AGENT_DETAILS } from '@/data/cityBuilderData';
import { useCityBuilder } from './CityBuilderContext';

// Scene configuration constants
const SCENE_CONFIG = {
  modelYOffset: 0.8,
  grid: { size: 10, cellSize: 2, divisions: 10 },
  camera: { position: [15, 15, 15], fov: 50, near: 0.1, far: 1000 },
  orbit: { minDistance: 3, maxDistance: 50, minPolarAngle: Math.PI / 6, maxPolarAngle: Math.PI / 2.5, panSpeed: 0.5, zoomSpeed: 0.8 },
  ground: { size: 50 },
  bloom: { luminanceThreshold: 0.7, luminanceSmoothing: 0.9, radius: 0.8 },
  dust: { count: 30, height: 8, spread: 20 },
};

// Keep backward-compat aliases
const MODEL_Y_OFFSET = SCENE_CONFIG.modelYOffset;
const GRID_CONFIG = SCENE_CONFIG.grid;

// Loading spinner shown while 3D models load
function LoadingSpinner() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card/90 backdrop-blur border border-border shadow-lg">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-muted-foreground font-medium">Loading 3D scene...</p>
      </div>
    </Html>
  );
}

// Ambient floating dust motes for atmosphere
function AmbientDust({ isLightMode }) {
  const count = 30;
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 20;
      p[i * 3 + 1] = Math.random() * 8;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(t * 0.1 + i) * delta * 0.02;
      arr[i * 3 + 1] += delta * 0.01;
      if (arr[i * 3 + 1] > 8) arr[i * 3 + 1] = 0;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={isLightMode ? '#d4a574' : '#4fc3f7'}
        transparent
        opacity={0.3}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// Camera controller with zoom-to-target support
function CameraController({ targetPosition, isZoomed, scrollZoomEnabled }) {
  const controlsRef = useRef();

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[15, 15, 15]}
        fov={50}
        near={0.1}
        far={1000}
      />
      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={scrollZoomEnabled}
        enableRotate={true}
        minDistance={3}
        maxDistance={50}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.5}
        panSpeed={0.5}
        zoomSpeed={0.8}
      />
    </>
  );
}

// Grid view controls overlay
function GridControls({ scrollZoomEnabled, onToggleScrollZoom, isLightMode, isFullscreen, onToggleFullscreen }) {
  return (
    <div className="absolute top-3 left-3 z-50 flex gap-2">
      <button
        onClick={onToggleScrollZoom}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all shadow-md ${
          scrollZoomEnabled
            ? 'bg-primary text-primary-foreground'
            : isLightMode
              ? 'bg-white/90 text-gray-700 hover:bg-white border border-gray-200'
              : 'bg-gray-800/90 text-gray-200 hover:bg-gray-700 border border-gray-600'
        }`}
        title={scrollZoomEnabled ? 'Disable scroll zoom' : 'Enable scroll zoom'}
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
        </svg>
        {scrollZoomEnabled ? 'Zoom On' : 'Zoom Off'}
      </button>
      <button
        onClick={onToggleFullscreen}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all shadow-md ${
          isFullscreen
            ? 'bg-primary text-primary-foreground'
            : isLightMode
              ? 'bg-white/90 text-gray-700 hover:bg-white border border-gray-200'
              : 'bg-gray-800/90 text-gray-200 hover:bg-gray-700 border border-gray-600'
        }`}
        title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      >
        {isFullscreen ? (
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        )}
        {isFullscreen ? 'Exit' : 'Fullscreen'}
      </button>
    </div>
  );
}

// Minimal info tile overlay component (rendered outside Canvas)
function InfoTileOverlay({ building, onZoom, onClose, isZoomed, isLightMode }) {
  if (!building) return null;

  const details = AGENT_DETAILS[building.blockId];
  if (!details) return null;

  return (
    <div
      className="absolute top-3 left-3 z-50"
      style={{ pointerEvents: 'auto' }}
    >
      <div
        className={`rounded-lg overflow-hidden shadow-lg backdrop-blur-md border ${
          isLightMode
            ? 'bg-white/90 border-gray-200'
            : 'bg-gray-900/90 border-gray-700'
        }`}
      >
        {/* Compact Header */}
        <div
          className="px-3 py-2 flex items-center gap-2"
          style={{
            background: `linear-gradient(135deg, ${building.color}, ${building.colorDark})`,
          }}
        >
          <span className="text-xl">{building.icon}</span>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-sm truncate">{details.title}</h3>
            <p className="text-white/70 text-xs">{details.role}</p>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-xs transition-colors flex-shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Compact Content */}
        <div className={`px-3 py-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
          <p className="text-xs leading-relaxed line-clamp-2">{details.description}</p>

          {details.realWorldExample && (
            <p className="text-xs text-muted-foreground mt-2 italic">
              💡 {details.realWorldExample}
            </p>
          )}
          {details.didYouKnow && (
            <p className="text-xs text-muted-foreground/70 mt-1">
              📌 {details.didYouKnow}
            </p>
          )}

          {/* Zoom Button */}
          <button
            onClick={onZoom}
            className={`w-full mt-2 py-1.5 rounded text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              isZoomed
                ? isLightMode
                  ? 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : ''
            }`}
            style={!isZoomed ? {
              background: `linear-gradient(135deg, ${building.color}, ${building.colorDark})`,
              color: 'white',
            } : {}}
          >
            {isZoomed ? (
              <>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                </svg>
                Zoom Out
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
                Focus
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Scene content
function SceneContent({
  placedBuildings,
  connections,
  selectedBlock,
  connectionMode,
  connectionSource,
  onPlaceBuilding,
  onBuildingClick,
  onDeleteBuilding,
  isLightMode,
  availableBlocks,
}) {
  const [hoverPosition, setHoverPosition] = useState(null);
  const [hoverCell, setHoverCell] = useState(null);

  // Get block data for hover preview
  const selectedBlockData = useMemo(() => {
    if (!selectedBlock) return null;
    return availableBlocks.find(b => b.id === selectedBlock);
  }, [selectedBlock, availableBlocks]);

  // Handle grid hover
  const handleGridHover = useCallback((position, gridCell) => {
    if (!selectedBlock) {
      setHoverPosition(null);
      setHoverCell(null);
      return;
    }

    // Check if cell is occupied
    const isOccupied = placedBuildings.some(
      b => b.gridCell.row === gridCell.row && b.gridCell.col === gridCell.col
    );

    if (isOccupied) {
      setHoverPosition(null);
      setHoverCell(null);
      return;
    }

    setHoverPosition(position);
    setHoverCell(gridCell);
  }, [selectedBlock, placedBuildings]);

  // Handle grid click
  const handleGridClick = useCallback((position, gridCell) => {
    if (selectedBlock) {
      onPlaceBuilding(position, gridCell);
      setHoverPosition(null);
      setHoverCell(null);
    }
  }, [selectedBlock, onPlaceBuilding]);

  return (
    <>
      {/* Enhanced Lighting */}
      <ambientLight intensity={isLightMode ? 0.6 : 0.3} />
      <directionalLight
        position={[15, 25, 15]}
        intensity={isLightMode ? 1.2 : 0.7}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[-10, 15, -10]} intensity={0.4} color={isLightMode ? '#ffecd2' : '#4fc3f7'} />
      <pointLight position={[0, 12, 0]} intensity={0.6} color={isLightMode ? '#fff8e1' : '#4fc3f7'} distance={30} />

      {/* Rim lights for better building definition */}
      <pointLight position={[12, 8, -12]} intensity={0.3} color="#ff9ff3" distance={25} />
      <pointLight position={[-12, 8, 12]} intensity={0.3} color="#48dbfb" distance={25} />

      {/* Sky and atmosphere */}
      {isLightMode ? (
        <Sky
          distance={450000}
          sunPosition={[100, 20, 100]}
          inclination={0.6}
          azimuth={0.25}
          turbidity={8}
          rayleigh={0.5}
        />
      ) : (
        <>
          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
          <fog attach="fog" args={['#0a0a1a', 20, 60]} />
        </>
      )}

      {/* Environment */}
      <Environment preset={isLightMode ? 'city' : 'night'} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color={isLightMode ? '#a8d5a2' : '#1a1a2e'}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Grid */}
      <CityGrid
        config={GRID_CONFIG}
        onHover={handleGridHover}
        onClick={handleGridClick}
        isLightMode={isLightMode}
        selectedBlock={selectedBlock}
      />

      {/* Contact shadow under the grid */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <shadowMaterial transparent opacity={0.15} />
      </mesh>

      {/* Ambient dust particles */}
      <AmbientDust isLightMode={isLightMode} />

      {/* Placed Buildings */}
      {placedBuildings.map((building) => (
        <CityBuilding
          key={building.id}
          building={building}
          isSelected={connectionSource === building.id}
          isConnectionMode={connectionMode}
          onClick={() => onBuildingClick(building.id)}
          onDelete={() => onDeleteBuilding(building.id)}
        />
      ))}

      {/* Hover Preview */}
      {hoverPosition && selectedBlockData && (
        <CityBuilding
          building={{
            ...selectedBlockData,
            id: 'preview',
            blockId: selectedBlock,
            position: hoverPosition,
          }}
          isPreview={true}
        />
      )}

      {/* Connections */}
      {connections.map((connection) => {
        const sourceBuilding = placedBuildings.find(b => b.id === connection.sourceId);
        const targetBuilding = placedBuildings.find(b => b.id === connection.targetId);

        if (!sourceBuilding || !targetBuilding) return null;

        // Determine connection type from source block
        const srcId = sourceBuilding.blockId;
        const connectionType =
          (srcId === 'planner' || srcId === 'router') ? 'control' :
          (srcId === 'safety' || srcId === 'validator') ? 'safety' :
          'data';

        return (
          <ConnectionPipe
            key={connection.id}
            start={sourceBuilding.position}
            end={targetBuilding.position}
            color={sourceBuilding.color}
            type={connectionType}
          />
        );
      })}

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.7}
          luminanceSmoothing={0.9}
          intensity={isLightMode ? 0.3 : 0.5}
          radius={0.8}
        />
        <Vignette darkness={isLightMode ? 0.2 : 0.4} offset={0.5} />
      </EffectComposer>
    </>
  );
}

// Fullscreen overlay panel component
function FullscreenOverlayPanel() {
  const {
    isLightMode,
    availableBlocks,
    challenge,
    currentHint,
    showHints,
    setShowHints,
    selectedBlock,
    setSelectedBlock,
    placedBuildings,
    selectedBuilding,
    clearCanvas,
    validateArchitecture,
    isValid,
    validationMessage,
    nextChallenge,
    currentChallenge,
    challengesLength,
    connectionSource,
    setConnectionSource,
  } = useCityBuilder();
  return (
    <div className="absolute top-3 right-3 z-50 w-64 space-y-3 max-h-[calc(100%-24px)] overflow-y-auto">
      {/* Steps/Hints Tile */}
      {showHints && currentHint && (
        <div
          className={`p-3 rounded-lg border-2 backdrop-blur-md shadow-lg ${
            currentHint.step === 'done'
              ? 'bg-green-500/20 border-green-500/50'
              : isLightMode
                ? 'bg-white/90 border-primary/30'
                : 'bg-gray-900/90 border-primary/30'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <svg className={`w-4 h-4 ${currentHint.step === 'done' ? 'text-green-500' : 'text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span className={`text-xs font-medium ${currentHint.step === 'done' ? 'text-green-500' : 'text-primary'}`}>
              {currentHint.step === 'done' ? 'Ready!' : `Step ${currentHint.step}`}
            </span>
            <button
              onClick={() => setShowHints(false)}
              className={`ml-auto p-1 rounded ${isLightMode ? 'hover:bg-gray-200' : 'hover:bg-gray-700'}`}
            >
              <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
          <div className="flex items-start gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base shrink-0 ${
              currentHint.step === 'done' ? 'bg-green-500/30' : 'bg-primary/20'
            }`}>
              {currentHint.icon}
            </div>
            <p className={`text-xs font-medium leading-relaxed ${isLightMode ? 'text-gray-700' : 'text-gray-200'}`}>
              {currentHint.text}
            </p>
          </div>
          {currentHint.highlight && (
            <div className="flex items-center gap-1 mt-2 flex-wrap">
              {currentHint.highlight.map((blockId, idx) => {
                const block = availableBlocks.find(b => b.id === blockId);
                return block ? (
                  <span key={blockId} className="flex items-center">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-medium text-white"
                      style={{ background: block.color }}
                    >
                      {block.icon} {block.name}
                    </span>
                    {idx < currentHint.highlight.length - 1 && (
                      <svg className="w-3 h-3 mx-1 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </span>
                ) : null;
              })}
            </div>
          )}
        </div>
      )}

      {/* Show hints toggle */}
      {!showHints && (
        <button
          onClick={() => setShowHints(true)}
          className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded ${
            isLightMode ? 'text-gray-600 hover:bg-gray-200' : 'text-gray-400 hover:bg-gray-700'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Show hints
        </button>
      )}

      {/* Selected Building More Info */}
      {selectedBuilding && AGENT_DETAILS[selectedBuilding.blockId] && (
        <div
          className={`rounded-lg overflow-hidden shadow-lg backdrop-blur-md border ${
            isLightMode ? 'bg-white/90 border-gray-200' : 'bg-gray-900/90 border-gray-700'
          }`}
        >
          <div
            className="p-3"
            style={{
              background: `linear-gradient(135deg, ${selectedBuilding.color}, ${selectedBuilding.colorDark})`,
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{selectedBuilding.icon}</span>
              <div>
                <div className="text-white font-bold text-sm">{AGENT_DETAILS[selectedBuilding.blockId].title}</div>
                <div className="text-white/80 text-xs">{AGENT_DETAILS[selectedBuilding.blockId].role}</div>
              </div>
            </div>
          </div>
          <div className={`px-3 py-2 ${isLightMode ? 'text-gray-700' : 'text-gray-300'}`}>
            <p className="text-xs leading-relaxed">{AGENT_DETAILS[selectedBuilding.blockId].description}</p>
            {AGENT_DETAILS[selectedBuilding.blockId].realWorldExample && (
              <p className="text-xs text-muted-foreground mt-2 italic">
                💡 {AGENT_DETAILS[selectedBuilding.blockId].realWorldExample}
              </p>
            )}
            {AGENT_DETAILS[selectedBuilding.blockId].didYouKnow && (
              <p className="text-xs text-muted-foreground/70 mt-1">
                📌 {AGENT_DETAILS[selectedBuilding.blockId].didYouKnow}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Clear/Verify Actions */}
      <div className="relative">
        <div
          className={`p-3 rounded-lg backdrop-blur-md border shadow-lg ${
            isLightMode ? 'bg-white/90 border-gray-200' : 'bg-gray-900/90 border-gray-700'
          }`}
        >
          <div className="flex flex-col gap-2">
            {connectionSource && (
              <div className="flex items-center gap-2 px-2 py-1.5 bg-primary/20 rounded-lg border border-primary/30">
                <svg className="w-3.5 h-3.5 text-primary animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-xs text-primary font-medium flex-1">Click to connect</span>
                <button
                  onClick={() => setConnectionSource(null)}
                  className="text-xs text-muted-foreground hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            )}
            <div className="flex gap-2">
              <button
                onClick={clearCanvas}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  isLightMode
                    ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
                    : 'bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Clear
              </button>
              <button
                onClick={validateArchitecture}
                disabled={isValid}
                className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isValid
                    ? 'bg-green-500 text-white cursor-not-allowed'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}
              >
                {isValid ? 'Complete!' : 'Verify'}
              </button>
            </div>
            {isValid && currentChallenge < challengesLength - 1 && (
              <button
                onClick={nextChallenge}
                className="w-full px-2.5 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
              >
                Next Challenge
              </button>
            )}
            {validationMessage && (
              <span className={`text-xs text-center ${isValid ? 'text-green-500' : 'text-red-500'}`}>
                {validationMessage}
              </span>
            )}
          </div>
        </div>

        {/* Bouncing Hint Tooltip - Show when architecture is ready to verify */}
        {currentHint?.step === 'done' && !isValid && (
          <div
            className="absolute right-full mr-2 z-[100]"
            style={{
              top: '50%',
              transform: 'translateY(-50%)',
              animation: 'gentleBounce 1.5s ease-in-out infinite',
            }}
          >
            <div className="bg-primary text-primary-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium">
              Click to verify! 👉
              <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-primary rotate-45" />
            </div>
          </div>
        )}
      </div>

      {/* Building Blocks */}
      <div className="relative">
        <div
          className={`p-3 rounded-lg backdrop-blur-md border shadow-lg ${
            isLightMode ? 'bg-white/90 border-gray-200' : 'bg-gray-900/90 border-gray-700'
          }`}
        >
          <h3 className={`font-semibold mb-2 text-sm ${isLightMode ? 'text-gray-800' : 'text-gray-200'}`}>Buildings</h3>
          <div className="grid grid-cols-2 gap-1.5">
            {availableBlocks.map((block) => {
              const isRequired = challenge?.requiredBlocks?.includes(block.id);
              const isPlaced = placedBuildings.some(b => b.blockId === block.id);
              const isSelected = selectedBlock === block.id;

              return (
                <button
                  key={block.id}
                  onClick={() => setSelectedBlock(isSelected ? null : block.id)}
                  className={`p-1.5 rounded-lg text-[10px] font-medium transition-all ${
                    isSelected ? 'ring-2 ring-white scale-105' : ''
                  } ${isPlaced && isRequired ? 'opacity-50' : ''}`}
                  style={{
                    background: `linear-gradient(135deg, ${block.color}, ${block.colorDark})`,
                  }}
                >
                  <div className="text-sm mb-0.5">{block.icon}</div>
                  <div className="text-white font-semibold text-[10px]">{block.name}</div>
                  {isRequired && (
                    <div className="text-[9px] bg-white/20 rounded px-1 mt-0.5">Required</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bouncing Hint Tooltip - Show when no buildings placed */}
        {placedBuildings.length === 0 && (
          <div
            className="absolute right-full mr-2 z-[100]"
            style={{
              top: '3rem',
              animation: 'gentleBounce 1.5s ease-in-out infinite',
            }}
          >
            <div className="bg-primary text-primary-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium">
              Start by adding the Input block! 👉
              <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-primary rotate-45" />
            </div>
          </div>
        )}
      </div>

      {/* Bouncing Animation Keyframes */}
      <style>{`
        @keyframes gentleBounce {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-5px); }
        }
      `}</style>
    </div>
  );
}

// Main component
export default function CityBuilderScene() {
  const {
    placedBuildings,
    connections,
    selectedBlock,
    connectionMode,
    connectionSource,
    handlePlaceBuilding: onPlaceBuilding,
    handleBuildingClick: onBuildingClick,
    deleteBuilding: onDeleteBuilding,
    isLightMode,
    availableBlocks,
    selectedBuilding,
    isFullscreen,
    onToggleFullscreen,
  } = useCityBuilder();
  const [isZoomed, setIsZoomed] = useState(false);
  const [scrollZoomEnabled, setScrollZoomEnabled] = useState(false);

  // Reset zoom when building is deselected
  useEffect(() => {
    if (!selectedBuilding) {
      setIsZoomed(false);
    }
  }, [selectedBuilding]);

  const handleToggleScrollZoom = useCallback(() => {
    setScrollZoomEnabled(prev => !prev);
  }, []);

  // Prevent body scroll when fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  return (
    <div
      className={`relative ${isFullscreen ? 'fixed z-[9999] overflow-hidden' : 'w-full h-full'}`}
      style={isFullscreen ? {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
      } : {}}
    >
      <Canvas
        shadows
        gl={{ alpha: true, antialias: true }}
        style={{
          width: '100%',
          height: '100%',
          background: isLightMode
            ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
            : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
        }}
      >
        <Suspense fallback={<LoadingSpinner />}>
        <CameraController
          targetPosition={selectedBuilding?.position}
          isZoomed={isZoomed}
          scrollZoomEnabled={scrollZoomEnabled}
        />
        <SceneContent
          placedBuildings={placedBuildings}
          connections={connections}
          selectedBlock={selectedBlock}
          connectionMode={connectionMode}
          connectionSource={connectionSource}
          onPlaceBuilding={onPlaceBuilding}
          onBuildingClick={onBuildingClick}
          onDeleteBuilding={onDeleteBuilding}
          isLightMode={isLightMode}
          availableBlocks={availableBlocks}
        />
        </Suspense>
      </Canvas>

      {/* Grid Controls Overlay */}
      <GridControls
        scrollZoomEnabled={scrollZoomEnabled}
        onToggleScrollZoom={handleToggleScrollZoom}
        isLightMode={isLightMode}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
      />

      {/* Fullscreen Overlay Panel */}
      {isFullscreen && <FullscreenOverlayPanel />}
    </div>
  );
}
