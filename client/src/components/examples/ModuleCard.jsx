import ModuleCard from '../ModuleCard';
import planningIcon from '@assets/generated_images/Origami_map_for_Planning_053954e4.png';

export default function ModuleCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <ModuleCard
        title="Planning"
        description="Learn how agents break down complex goals into actionable steps, just like folding paper requires a sequence of precise movements."
        icon={planningIcon}
        color="teal"
        detailedContent="Planning is the foundation of intelligent agent behavior. Agents must decompose high-level goals into executable sub-tasks, manage dependencies, and adapt when plans go awry. This module covers task decomposition, goal hierarchies, and replanning strategies."
        codeExample={`function createPlan(goal) {
  const steps = decomposeGoal(goal);
  const dependencies = analyzeDeps(steps);
  return optimizeSequence(steps, dependencies);
}`}
        index={0}
      />
    </div>
  );
}
