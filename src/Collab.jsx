import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'react-bootstrap-icons';
import logo from './assets/logo.jpg';
import logox from './assets/logox.jpg';
import logoy from './assets/logoy.jpg';
import logoz from './assets/logoz.jpg';
import logow from './assets/logow.jpg';

const Collab = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const partners = [
    { src: logo, alt: "TechCorp - Strategic Partner", name: "TechCorp" },
    { src: logox, alt: "InnovateLabs - Innovation Partner", name: "InnovateLabs" },
    { src: logoy, alt: "CloudScale - Cloud Partner", name: "CloudScale" },
    { src: logoz, alt: "DataFlow - Data Partner", name: "DataFlow" },
    { src: logow, alt: "NextGen - Technology Partner", name: "NextGen" },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-50 to-indigo-50 py-16 overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm mb-4">
            Our Partners
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join 500+ companies worldwide that trust Almas Tech for their technology needs
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`group transform transition-all duration-500 ${
                isVisible ? 'animate-fadeInUp' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer">
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="w-24 h-24 object-contain mx-auto mb-3 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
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
            <Icons.Trophy className="text-yellow-500" />
            <span className="text-gray-700 text-sm">Best Tech Partner 2024</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Icons.Globe className="text-indigo-600" />
            <span className="text-gray-700 text-sm">Global Presence</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Icons.Clock className="text-green-600" />
            <span className="text-gray-700 text-sm">24/7 Support</span>
          </div>
        </div>
      </div>

      {/* Animation Keyframes - Add to global CSS */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Collab;