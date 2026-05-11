import { CheckCircle, PeopleFill, GraphUpArrow, Quote } from 'react-bootstrap-icons';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import directorImg from '@/assets/Imp.jpg'; // Ensure this path is correct
import { ABOUT_DATA } from '@/data/about';

const cn = (...classes: Array<string | undefined | false>) => classes.filter(Boolean).join(' ');

// Helper to render specific icons based on type
const MetricIcon = ({ type }) => {
  switch (type) {
    case 'check': return <CheckCircle className="text-white text-3xl" aria-hidden="true" />;
    case 'people': return <PeopleFill className="text-white text-3xl" aria-hidden="true" />;
    case 'graph': return <GraphUpArrow className="text-white text-3xl" aria-hidden="true" />;
  }
};

export default function About() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animClass = prefersReducedMotion ? '' : 'animate-fadeInUp';

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50" aria-labelledby="about-heading">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        {/* Header & Legacy */}
        <div className={cn("text-center mb-16 space-y-6", animClass)}>
          <span className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm">
            Our Legacy
          </span>
          <h2 id="about-heading" className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            About Almas Tech
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              Established in <span className="font-bold text-indigo-600">{ABOUT_DATA.legacyYear}</span>, Almas Tech has upheld a reputation for excellence for centuries. 
              With a commitment to innovation, we continually evolve with the times, delivering cutting-edge solutions 
              that shape the future of technology.
            </p>
            
            <blockquote className="mt-8 p-6 bg-white rounded-xl shadow-lg border-l-4 border-indigo-600">
              <Quote className="text-indigo-600 text-3xl mb-3 block mx-auto" aria-hidden="true" />
              <p className="text-gray-600 italic text-lg">
                "{ABOUT_DATA.quote}"
              </p>
            </blockquote>
          </div>
        </div>

        {/* Leadership Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Meet Our Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
            {ABOUT_DATA.directors.map((director, index) => (
              <article 
                key={index}
                className={cn(
                  "group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl flex flex-col",
                  prefersReducedMotion ? '' : 'hover:-translate-y-2'
                )}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={directorImg} 
                    alt={`${director.name}, ${director.role}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                    {director.icon}
                  </div>
                </div>
                <div className="p-6 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-1">{director.name}</h4>
                    <p className="text-indigo-600 font-semibold text-sm mb-3">{director.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{director.description}</p>
                  </div>
                  {/* Social Placeholder - Add real links if available */}
                  <div className="mt-4 flex justify-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="sr-only">Social links for {director.name}</span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">🔗</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ABOUT_DATA.metrics.map((metric, index) => (
            <div 
              key={index}
              className={cn(
                "group text-center p-8 bg-white rounded-2xl shadow-lg transition-all duration-300",
                prefersReducedMotion ? '' : 'hover:-translate-y-2 hover:shadow-2xl'
              )}
            >
              <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${metric.color} mb-4 shadow-md`}>
                <MetricIcon type={metric.iconType} />
              </div>
              <h4 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {metric.value}
              </h4>
              <p className="text-gray-600 font-semibold">{metric.label}</p>
              <div className={cn(
                "mt-4 w-12 h-1 bg-indigo-600 rounded-full mx-auto transition-all duration-300",
                prefersReducedMotion ? '' : 'group-hover:w-24'
              )} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}