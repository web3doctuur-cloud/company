import React from 'react';
import ima from './assets/Ima.jpg';
import { useTypewriter, Cursor } from 'react-simple-typewriter';

const Intro = () => {
  const [text] = useTypewriter({
    words: ['Student', 'Front-end Developer', 'React.js Developer', 'UI/UX Enthusiast'],
    loop: true,
    typeSpeed: 100,
    delaySpeed: 1500,
    deleteSpeed: 80,
  });

  const handleDownload = () => {
    // Trigger download with tracking
    window.open('https://docs.google.com/document/d/1RilV56pTzrDKzdUYXLVXio2wTN6OEnJN5rsezgMSpBA/edit?usp=drivesdk', '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-indigo-50 py-16 md:py-24 px-4" id="intro">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image Section */}
          <div className="flex-1 flex justify-center animate-fadeInLeft">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
              <img 
                src={ima} 
                alt="Yusuf Rodiah Hadizah - Front-end Developer portrait" 
                className="relative w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-2xl transform group-hover:scale-105 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-3 border-white animate-pulse" />
            </div>
          </div>

          {/* Text Section */}
          <div className="flex-1 text-center md:text-left animate-fadeInRight">
            <div className="inline-block px-3 py-1 bg-indigo-100 rounded-full text-indigo-600 text-sm font-semibold mb-4">
              ✨ Available for work
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-gray-800">I'm </span>
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Yusuf Rodiah Hadizah
              </span>
            </h1>
            
            <div className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">
              {text}
              <Cursor cursorStyle="|" cursorColor="#4f46e5" />
            </div>
            
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-6">
              <Icons.Building className="text-indigo-600" />
              <p className="text-gray-600">
                <span className="font-bold text-gray-800">Undergraduate Student</span>
                <span className="mx-2">•</span>
                University of Ilorin, Kwara State
              </p>
            </div>
            
            <p className="text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              Passionate about creating beautiful and functional web experiences. 
              Specializing in React.js and modern front-end technologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={handleDownload}
                className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icons.Download className="group-hover:translate-y-0.5 transition-transform" />
                Download Resume
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icons.Envelope className="group-hover:translate-x-0.5 transition-transform" />
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Import missing icons
import * as Icons from 'react-bootstrap-icons';

export default Intro;