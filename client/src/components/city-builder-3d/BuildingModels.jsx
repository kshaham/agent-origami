import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

// Model paths
const MODEL_PATHS = {
  input: '/models/buildings/city-hall-transformed.glb',
  llm: '/models/buildings/data-center-transformed.glb',
  output: '/models/buildings/tv-station-transformed.glb',
  memory: '/models/buildings/city-library-transformed.glb',
  tools: '/models/buildings/service-center-transformed.glb',
  planner: '/models/buildings/urban-planning-transformed.glb',
  reasoning: '/models/buildings/supreme-court-transformed.glb',
  safety: '/models/buildings/emergency-services-transformed.glb',
  router: '/models/buildings/highway-system-transformed.glb',
  validator: '/models/buildings/security-checkpoint-transformed.glb',
  logger: '/models/buildings/news-bureau-transformed.glb',
  cache: '/models/buildings/express-lane-transformed.glb',
};

// Default rotation to convert TripoSR Z-up to Three.js Y-up
const DEFAULT_ROTATION = [-Math.PI / 2, 0, 0];

// Generic building component that loads GLB model with vertex colors from TripoSR
function GLBBuilding({ modelPath, scale = 1, rotation = DEFAULT_ROTATION, ...props }) {
  const { nodes, materials } = useGLTF(modelPath);

  // Get the mesh node - TripoSR models use geometry_0
  const meshNode = nodes.geometry_0;

  // Create material that preserves vertex colors from the emoji conversion
  const material = useMemo(() => {
    // Get the original material from the model
    const originalMaterial = meshNode?.material;
    if (originalMaterial) {
      // Clone and enhance the material
      const mat = originalMaterial.clone();
      mat.roughness = 0.4;
      mat.metalness = 0.1;
      mat.vertexColors = true; // Ensure vertex colors are used
      return mat;
    }
    // Fallback material
    return new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      roughness: 0.4,
      metalness: 0.1,
      vertexColors: true,
    });
  }, [meshNode]);

  if (!meshNode) {
    console.warn(`No geometry found in model: ${modelPath}`);
    return null;
  }

  return (
    <group scale={scale} {...props}>
      <mesh
        castShadow
        receiveShadow
        geometry={meshNode.geometry}
        material={material}
        rotation={rotation}
        position={[0, 0, 0]}
      />
    </group>
  );
}

// City Hall - Input (Temple emoji)
export function CityHallBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.input} scale={scale * 2} />;
}

// Data Center - LLM (Server rack)
export function DataCenterBuilding({ scale = 1 }) {
  // This model needs additional rotation to stand upright
  return <GLBBuilding modelPath={MODEL_PATHS.llm} scale={scale * 2} rotation={[-Math.PI / 2, 0, Math.PI]} />;
}

// TV Station - Output (TV emoji)
export function TVStationBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.output} scale={scale * 2} />;
}

// City Library - Memory (Books emoji)
export function CityLibraryBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.memory} scale={scale * 2} />;
}

// Service Center - Tools (Office Building emoji)
export function ServiceCenterBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.tools} scale={scale * 2} />;
}

// Urban Planning - Planner (Map emoji)
export function UrbanPlanningBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.planner} scale={scale * 2} />;
}

// Supreme Court - Reasoning (Scales emoji)
export function SupremeCourtBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.reasoning} scale={scale * 2} />;
}

// Emergency Services - Safety (Siren emoji)
export function EmergencyServicesBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.safety} scale={scale * 2} />;
}

// Highway System - Router (Highway emoji)
export function HighwaySystemBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.router} scale={scale * 2} />;
}

// Security Checkpoint - Validator (Lock emoji)
export function SecurityCheckpointBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.validator} scale={scale * 2} />;
}

// News Bureau - Logger (Newspaper emoji)
export function NewsBureauBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.logger} scale={scale * 2} />;
}

// Express Lane - Cache (Dash emoji)
export function ExpressLaneBuilding({ scale = 1 }) {
  return <GLBBuilding modelPath={MODEL_PATHS.cache} scale={scale * 2} />;
}

// Map of block IDs to building components
export const BUILDING_COMPONENTS = {
  input: CityHallBuilding,
  llm: DataCenterBuilding,
  output: TVStationBuilding,
  memory: CityLibraryBuilding,
  tools: ServiceCenterBuilding,
  planner: UrbanPlanningBuilding,
  reasoning: SupremeCourtBuilding,
  safety: EmergencyServicesBuilding,
  router: HighwaySystemBuilding,
  validator: SecurityCheckpointBuilding,
  logger: NewsBureauBuilding,
  cache: ExpressLaneBuilding,
};

// Preload all models for better performance
Object.values(MODEL_PATHS).forEach((path) => {
  useGLTF.preload(path);
});
