import ModulesSection from '../ModulesSection';
import planningIcon from '@assets/generated_images/Origami_map_for_Planning_053954e4.png';
import memoryIcon from '@assets/generated_images/Origami_box_for_Memory_71c0bc06.png';

export default function ModulesSectionExample() {
  const modules = [
    {
      title: 'Planning',
      description: 'Learn how agents break down complex goals into actionable steps.',
      icon: planningIcon,
      color: 'teal',
      detailedContent: 'Planning is the foundation of intelligent agent behavior.',
      codeExample: 'function plan(goal) { return steps; }',
    },
    {
      title: 'Memory',
      description: 'Discover how agents store and retrieve information efficiently.',
      icon: memoryIcon,
      color: 'purple',
      detailedContent: 'Memory systems enable agents to learn from experience.',
    },
  ];

  return <ModulesSection modules={modules} />;
}
