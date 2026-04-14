import React, { useState, useEffect, useCallback } from 'react';
import * as Icons from 'react-bootstrap-icons';

const reviews = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechCorp",
    review: "Exceptional work! The team delivered beyond expectations. The UI is stunning and the performance is outstanding. Highly recommended!",
    rating: 5,
    avatar: "JD",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Product Manager",
    review: "Great collaboration! The team was responsive and delivered high-quality work on time. Will definitely work with them again.",
    rating: 5,
    avatar: "JS",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Sam Wilson",
    role: "Startup Founder",
    review: "Amazing experience from start to finish. They understood our vision and brought it to life perfectly. The attention to detail is impressive.",
    rating: 5,
    avatar: "SW",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Alex Johnson",
    role: "CTO",
    review: "Professional, skilled, and creative. The technical expertise is top-notch. Looking forward to future collaborations.",
    rating: 4,
    avatar: "AJ",
    date: "1 week ago",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextReview = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  }, []);

  const prevReview = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextReview]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20 px-4" id="reviews">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        {/* Main Review Card */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 bg-white rounded-full p-3 shadow-lg hover:shadow-2xl transition-all duration-300 z-10 hover:scale-110"
            aria-label="Previous review"
          >
            <Icons.ChevronLeft className="text-indigo-600 text-xl" />
          </button>
          
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-white rounded-full p-3 shadow-lg hover:shadow-2xl transition-all duration-300 z-10 hover:scale-110"
            aria-label="Next review"
          >
            <Icons.ChevronRight className="text-indigo-600 text-xl" />
          </button>

          {/* Review Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 transition-all duration-500 animate-fadeIn">
            {/* Quote Icon */}
            <div className="text-indigo-600 text-6xl mb-6 opacity-50">"</div>
            
            {/* Review Text */}
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">
              {reviews[currentIndex].review}
            </p>
            
            {/* Rating Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Icons.StarFill 
                  key={i}
                  className={`text-2xl ${
                    i < reviews[currentIndex].rating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            
            {/* User Info */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                {reviews[currentIndex].avatar}
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{reviews[currentIndex].name}</h3>
              <p className="text-indigo-600 text-sm mb-2">{reviews[currentIndex].role}</p>
              <p className="text-gray-400 text-xs">{reviews[currentIndex].date}</p>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-8 space-x-3">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 h-3 bg-indigo-600 rounded-full' 
                  : 'w-3 h-3 bg-indigo-300 rounded-full hover:bg-indigo-400'
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Icons.ShieldCheck className="text-green-500" />
            <span className="text-gray-600 text-sm">4.8/5 average rating from 50+ reviews</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;