import { useState } from 'react';
import ProgressTracker from '../ProgressTracker';

export default function ProgressTrackerExample() {
  const [steps, setSteps] = useState([
    { id: 'planning', title: 'Planning', completed: false, current: false },
    { id: 'memory', title: 'Memory', completed: false, current: true },
    { id: 'tools', title: 'Tools', completed: false, current: false },
    { id: 'reasoning', title: 'Reasoning', completed: false, current: false },
    { id: 'execution', title: 'Execution', completed: false, current: false },
  ]);

  const handleStepClick = (stepId) => {
    setSteps(steps.map((s) => ({ ...s, current: s.id === stepId })));
  };

  return (
    <div className="min-h-screen bg-background">
      <ProgressTracker steps={steps} onStepClick={handleStepClick} />
    </div>
  );
}
