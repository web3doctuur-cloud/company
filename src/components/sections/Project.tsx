import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Button } from '@/components/ui/Button';
import { PROJECTS_DATA } from '@/data/projects';

export default function Project() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animClass = prefersReducedMotion ? '' : 'animate-fadeInUp';

  function cn(...classes: string[]): string {
    return classes.filter(Boolean).join(' ');
  }

  return (
    <section id="project" className="py-20 px-4 bg-gradient-to-br from-gray-900 to-indigo-900" aria-labelledby="projects-heading">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className={cn("text-center mb-16 space-y-4", animClass)}>
          <span className="inline-block px-4 py-1 bg-indigo-500/20 rounded-full text-indigo-300 font-semibold text-sm backdrop-blur-sm border border-indigo-500/30">
            Our Portfolio
          </span>
          <h2 id="projects-heading" className="text-4xl md:text-5xl font-bold text-white">
            Featured Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore some of our finest work that showcases our expertise in full-stack development, Web3 concepts, and performance optimization.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className={cn(
                "group relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 transition-all duration-500 flex flex-col",
                prefersReducedMotion ? '' : 'hover:scale-105 hover:shadow-2xl'
              )}
            >
              {/* Gradient Border Effect */}
              <div 
                className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} 
                aria-hidden="true" 
              />
              
              <div className="relative p-6 flex-1 flex flex-col">
                {/* Icon and Number */}
                <div className="flex justify-between items-start mb-4">
                  <div className="text-white/90">{project.icon}</div>
                  <div className="text-3xl font-bold text-white/20">#{project.id}</div>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                
                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 leading-relaxed flex-1">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    Live Demo
                  </Button>
                  {project.repoUrl && project.repoUrl !== '#' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                      onClick={() => window.open(project.repoUrl, '_blank')}
                      aria-label={`View source code for ${project.title}`}
                    >
                      Code
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}