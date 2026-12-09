import ModuleCard from './ModuleCard';

export default function ModulesSection({ modules }) {
  return (
    <section className="py-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Five Folds of <span className="gradient-text-primary">AI Mastery</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Each component is a fold in your journey. Click to unfold and discover the art behind
            intelligent agents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {modules.map((module, index) => (
            <ModuleCard key={module.title} {...module} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
