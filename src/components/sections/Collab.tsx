import { useEffect, useRef, useState } from 'react';
import { Trophy, Globe, Clock } from 'react-bootstrap-icons';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';
import { PARTNERS_LIST } from '@/data/partners';

// Import images directly for Vite compatibility
import logo1 from '@/assets/logo.jpg';
import logo2 from '@/assets/logox.jpg';
import logo3 from '@/assets/logoy.jpg';
import logo4 from '@/assets/logoz.jpg';
import logo5 from '@/assets/logow.jpg';

const LOGO_MAP: Record<number, string> = {
  1: logo1,
  2: logo2,
  3: logo3,
  4: logo4,
  5: logo5,
};

function useIntersectionObserver(ref: React.RefObject<Element>): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return isIntersecting;
}

export default function Collab() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section 
      id="collab" 
      ref={sectionRef}
      className="py-16 bg-gradient-to-r from-gray-50 to-indigo-50 overflow-hidden" 
      aria-labelledby="partners-heading"
    >
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className={cn("text-center mb-12 space-y-4", isVisible ? 'animate-fadeInUp' : 'opacity-0')}>
          <span className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm">
            Our Partners
          </span>
          <h2 id="partners-heading" className="text-3xl md:text-4xl font-bold text-gray-800">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join 500+ companies worldwide that trust Almas Tech for their technology needs
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {PARTNERS_LIST.map((partner, index) => (
            <div
              key={partner.id}
              className={cn(
                "group transform transition-all duration-500",
                isVisible ? 'animate-fadeInUp' : 'opacity-0'
              )}
              style={{ animationDelay: prefersReducedMotion ? '0ms' : `${index * 100}ms` }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col items-center justify-center h-full">
                <img
                  src={LOGO_MAP[partner.id]}
                  alt={`${partner.name} logo`}
                  className="w-24 h-24 object-contain mb-3 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <p className="text-center text-gray-600 text-sm font-semibold group-hover:text-indigo-600 transition-colors">
                  {partner.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Trophy className="text-yellow-500" aria-hidden="true" />
            <span className="text-gray-700 text-sm font-medium">Best Tech Partner 2024</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Globe className="text-indigo-600" aria-hidden="true" />
            <span className="text-gray-700 text-sm font-medium">Global Presence</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Clock className="text-green-600" aria-hidden="true" />
            <span className="text-gray-700 text-sm font-medium">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}