import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, StarFill, ShieldCheck } from 'react-bootstrap-icons';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';
import { REVIEWS_DATA } from '@/data/reviews';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  }, []);

  const prevReview = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion) return;
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextReview, prefersReducedMotion]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentReview = REVIEWS_DATA[currentIndex];

  return (
    <section id="reviews" className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-purple-50" aria-labelledby="reviews-heading">
      <div className="container mx-auto max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <span className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm">
            Testimonials
          </span>
          <h2 id="reviews-heading" className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-8 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all z-10 focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Previous review"
          >
            <ChevronLeft className="text-indigo-600 text-xl" />
          </button>
          
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-8 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all z-10 focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Next review"
          >
            <ChevronRight className="text-indigo-600 text-xl" />
          </button>

          {/* Review Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 transition-all duration-500 min-h-[300px] flex flex-col justify-center">
            <div className="text-indigo-600 text-6xl mb-6 opacity-20 font-serif leading-none" aria-hidden="true">"</div>
            
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">
              {currentReview.review}
            </p>
            
            {/* Rating */}
            <div className="flex justify-center mb-6" aria-label={`Rating: ${currentReview.rating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <StarFill 
                  key={i}
                  className={cn("text-2xl", i < currentReview.rating ? 'text-yellow-400' : 'text-gray-200')}
                  aria-hidden="true"
                />
              ))}
            </div>
            
            {/* User Info */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                {currentReview.avatar}
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{currentReview.name}</h3>
              <p className="text-indigo-600 text-sm mb-1">{currentReview.role}</p>
              <p className="text-gray-400 text-xs">{currentReview.date}</p>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-8 space-x-3" role="tablist" aria-label="Review navigation">
          {REVIEWS_DATA.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to review ${index + 1}`}
              className={cn(
                "transition-all duration-300 rounded-full focus-visible:ring-2 focus-visible:ring-indigo-500",
                index === currentIndex 
                  ? 'w-8 h-3 bg-indigo-600' 
                  : 'w-3 h-3 bg-indigo-300 hover:bg-indigo-400'
              )}
            />
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <ShieldCheck className="text-green-500" aria-hidden="true" />
            <span className="text-gray-600 text-sm font-medium">4.8/5 average rating from 50+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}