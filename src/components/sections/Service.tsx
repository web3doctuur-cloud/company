import { CheckCircle, ArrowRight } from 'react-bootstrap-icons';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils'; // Ensure this helper exists
import bgImage from '@/assets/canv1.jpg'; // Ensure this path is correct
import { SERVICES_DATA } from '@/data/services';

export default function Service() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animClass = prefersReducedMotion ? '' : 'animate-fadeInUp';

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('footer')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="service" className="relative py-20 px-4 overflow-hidden" aria-labelledby="services-heading">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 to-indigo-900/95" aria-hidden="true" />
      </div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Header */}
        <div className={cn("text-center mb-16 space-y-4", animClass)}>
          <span className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-indigo-300 font-semibold text-sm border border-white/20">
            What We Offer
          </span>
          <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-white">
            Our Premium Services
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We deliver excellence through innovative solutions tailored to your business needs.
            Let's collaborate and create something extraordinary together.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className={cn(
                "group relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 transition-all duration-500",
                prefersReducedMotion ? '' : 'hover:scale-105 hover:shadow-2xl'
              )}
            >
              {/* Glow Effect */}
              <div 
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} 
                aria-hidden="true" 
              />
              
              {/* Icon */}
              <div className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              
              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                    <CheckCircle className="text-green-400 text-xs flex-shrink-0 mt-1" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* Learn More Button */}
              <button 
                className="text-white text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                aria-label={`Learn more about ${service.title}`}
              >
                Learn More
                <ArrowRight className="text-sm group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
          <h3 className="text-2xl md:text-3xl text-white font-bold mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-gray-300 mb-6 max-w-lg mx-auto">
            Let's discuss how our services can help you achieve your goals.
          </p>
          <Button variant="primary" size="lg" onClick={handleScrollToContact}>
            Start a Project <ArrowRight className="ml-2" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}