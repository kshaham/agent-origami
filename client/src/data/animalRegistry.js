/**
 * Central registry for all origami animal simulators.
 *
 * Each entry maps an animalId to its configuration:
 * - name, difficulty, duration, description, agentConcepts
 * - icon: public path to animal image
 * - stepsModule: lazy import function returning the step array
 * - diagramComponent: optional lazy React component for step diagrams
 * - paperStyle: { light: {front, back, edge}, dark: {front, back, edge} }
 * - completion: { title, description, revealButtonLabel }
 * - reveal: { type: 'crane3d' | 'animal3d' | 'celebration', modelPath? }
 */

import { lazy } from 'react';

export const animalOrder = ['crane', 'boat', 'balloon', 'turtle', 'flower', 'dragon'];

export const animalRegistry = {
  crane: {
    id: 'crane',
    name: 'Origami Crane',
    difficulty: 'beginner',
    duration: '15 min',
    description:
      'The classic origami crane -- perfect for learning the fundamentals of agent planning and execution.',
    agentConcepts: ['Planning', 'Sequential Execution', 'State Management'],
    icon: '/attached_assets/generated_images/origami-crane-3d.png',
    stepsModule: () => import('@/data/paperSimulatorSteps').then((m) => m.paperSimulatorSteps),
    paperStyle: {
      light: { front: '#E8A87C', back: '#D4956B', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#5C3D2E', back: '#4A3224', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your crane is complete!',
      description:
        'You folded a flat sheet of paper into an origami crane using real polygon-clipping simulation.',
      revealButtonLabel: 'See it fly!',
    },
    reveal: { type: 'crane3d' },
  },

  boat: {
    id: 'boat',
    name: 'Paper Boat',
    difficulty: 'beginner',
    duration: '8 min',
    description:
      'A simple boat that teaches tool usage and API integration in agent systems.',
    agentConcepts: ['Tool Use', 'External APIs', 'Function Calling'],
    icon: '/attached_assets/generated_images/origami-boat-icon.png',
    stepsModule: () => import('@/data/boatSimulatorSteps').then((m) => m.boatSimulatorSteps),
    paperStyle: {
      light: { front: '#A8D5E2', back: '#95C5D4', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#2A4A54', back: '#223E48', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your boat is complete!',
      description:
        'You folded a paper boat -- one of the most classic and simple origami models.',
      revealButtonLabel: 'Celebrate!',
    },
    reveal: { type: 'celebration' },
  },

  balloon: {
    id: 'balloon',
    name: 'Paper Balloon',
    difficulty: 'beginner',
    duration: '12 min',
    description:
      'Fold the classic water bomb -- a paper balloon that inflates into a 3D cube with a puff of air.',
    agentConcepts: ['3D Transformation', 'Spatial Reasoning', 'Inflation Dynamics'],
    icon: '/attached_assets/generated_images/origami-balloon-transparent.png',
    stepsModule: () => import('@/data/balloonSimulatorSteps').then((m) => m.balloonSimulatorSteps),
    diagramComponent: lazy(() => import('@/components/paper-simulator/BalloonStepDiagram')),
    diagramFromStep: 6,
    paperStyle: {
      light: { front: '#7FB3D8', back: '#6BA3C8', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#2A4A5C', back: '#223E4E', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your balloon is complete!',
      description:
        'You folded a paper balloon from four creases through the waterbomb base to a shape ready to inflate.',
      revealButtonLabel: 'Celebrate!',
    },
    reveal: { type: 'celebration' },
  },

  turtle: {
    id: 'turtle',
    name: 'Swimming Turtle',
    difficulty: 'intermediate',
    duration: '20 min',
    description:
      'Fold a charming turtle and explore advanced agent reasoning and decision-making processes.',
    agentConcepts: ['Reasoning', 'Decision Trees', 'Adaptive Behavior'],
    icon: '/attached_assets/generated_images/origami-turtle-3d.png',
    stepsModule: () => import('@/data/turtleSimulatorSteps').then((m) => m.turtleSimulatorSteps),
    paperStyle: {
      light: { front: '#7BC8A4', back: '#68B895', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#2A5C44', back: '#224E3A', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your turtle is complete!',
      description:
        'You folded an origami turtle from the preliminary base through leg-shaping and head folds.',
      revealButtonLabel: 'See it swim!',
    },
    reveal: {
      type: 'animal3d',
      modelPath: '/attached_assets/3d_models/origami-turtle-3d-transformed.glb',
    },
  },

  flower: {
    id: 'flower',
    name: 'Lotus Flower',
    difficulty: 'intermediate',
    duration: '18 min',
    description:
      'Unfold a beautiful lotus while learning about multi-step agent workflows and orchestration.',
    agentConcepts: ['Workflow Orchestration', 'Parallel Processing', 'Task Coordination'],
    icon: '/attached_assets/generated_images/origami-butterfly-3d.png',
    stepsModule: () => import('@/data/flowerSimulatorSteps').then((m) => m.flowerSimulatorSteps),
    paperStyle: {
      light: { front: '#E8A4C8', back: '#D895B8', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#5C2A44', back: '#4E223A', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your lotus flower is complete!',
      description:
        'You folded a symmetrical lotus flower with layered petals using repeated fold patterns.',
      revealButtonLabel: 'Celebrate!',
    },
    reveal: { type: 'celebration' },
  },

  dragon: {
    id: 'dragon',
    name: 'Dragon',
    difficulty: 'advanced',
    duration: '35 min',
    description:
      'Master the complex dragon fold and tackle advanced agent architectures and optimization.',
    agentConcepts: ['Complex Planning', 'Error Handling', 'Performance Optimization'],
    icon: '/attached_assets/generated_images/origami-bull-3d.png',
    stepsModule: () => import('@/data/dragonSimulatorSteps').then((m) => m.dragonSimulatorSteps),
    paperStyle: {
      light: { front: '#A888C8', back: '#9678B8', edge: 'rgba(0,0,0,0.16)' },
      dark: { front: '#3A2A5C', back: '#30224E', edge: 'rgba(255,255,255,0.2)' },
    },
    completion: {
      title: 'Your dragon is complete!',
      description:
        'You folded an advanced origami dragon from the bird base through wing, neck, and tail formation.',
      revealButtonLabel: 'Celebrate!',
    },
    reveal: { type: 'celebration' },
  },
};
