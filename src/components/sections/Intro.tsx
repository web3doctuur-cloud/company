import type { MouseEvent } from 'react';
import { Building, Download, Envelope } from 'react-bootstrap-icons';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import introImg from '@/assets/Ima.jpg';
import { INTRO_DATA } from '@/data/intro';

export default function Intro() {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  const [text] = useTypewriter({
    words: [...INTRO_DATA.roles],
    loop: true,
    typeSpeed: prefersReducedMotion ? 0 : 100,
    delaySpeed: prefersReducedMotion ? 0 : 1500,
    deleteSpeed: prefersReducedMotion ? 0 : 80,
  });

  const handleScrollToContact = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const imageAnim = prefersReducedMotion ? '' : 'animate-fadeInLeft';
  const textAnim = prefersReducedMotion ? '' : 'animate-fadeInRight';

  return (
    <section id="intro" className="py-16 md:py-24 px-4 bg-gradient-to-br from-gray-50 to-indigo-50" aria-labelledby="intro-heading">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className={cn("flex-1 flex justify-center", imageAnim)}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" aria-hidden="true" />
              <img
                src={introImg}
                alt={`Portrait of ${INTRO_DATA.name}, ${INTRO_DATA.title}`}
                className="relative w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-2xl transform group-hover:scale-105 transition-all duration-500"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-[3px] border-white animate-pulse" aria-hidden="true" title="Available for work" />
            </div>
          </div>

          {/* Text */}
          <div className={cn("flex-1 text-center md:text-left space-y-6", textAnim)}>
            <div className="inline-block px-3 py-1 bg-indigo-100 rounded-full text-indigo-600 text-sm font-semibold" role="status">
              ✨ {INTRO_DATA.status}
            </div>

            <h1 id="intro-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold">
              <span className="text-gray-800">I'm </span>
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {INTRO_DATA.name}
              </span>
            </h1>

            <div className="text-2xl md:text-3xl font-semibold text-gray-700 min-h-[2.5rem]">
              {text}
              <Cursor cursorStyle="|" cursorColor="#4f46e5" />
            </div>

            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
              <Building className="text-indigo-600 flex-shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold text-gray-800">{INTRO_DATA.title}</span>
                <span className="mx-2" aria-hidden="true">•</span>
                {INTRO_DATA.institution}
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto md:mx-0">
              {INTRO_DATA.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button variant="primary" size="lg" onClick={() => window.open(INTRO_DATA.resumeUrl, '_blank')}>
                <Download className="mr-2" aria-hidden="true" /> Download Resume
              </Button>
              <Button variant="outline" size="lg" onClick={handleScrollToContact}>
                <Envelope className="mr-2" aria-hidden="true" /> Contact Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}