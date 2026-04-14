import React from 'react';
import rbg1 from './assets/lap1.jpg';
import * as Icons from 'react-bootstrap-icons';

const Home = () => {
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-gray-100" id="home">
      <div className="flex flex-col md:flex-row md:h-screen pt-10 font-sans">
        {/* Left Side - Text Section */}
        <div className="flex-1 py-10 md:py-20 px-6 md:px-10 lg:px-16 flex flex-col justify-center">
          <div className="animate-fadeInUp">
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-indigo-600 text-7xl md:text-8xl font-bold">27+</span>
              <span className="text-gray-400 text-lg">Years of Excellence</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-2">
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Almas Tech</span>
            </h1>
            <p className="text-gray-600 text-xl md:text-2xl font-light mt-2">Innovation Since 1457</p>
          </div>
          
          <div className="flex justify-start items-center mt-8 md:mt-12 animate-fadeInUp animation-delay-200">
            <button 
              onClick={(e) => handleScroll(e, 'service')}
              className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <Icons.Star className="group-hover:rotate-12 transition-transform" />
              <span className="font-semibold">Explore Services</span>
              <Icons.ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="mt-10 md:mt-16 animate-fadeInUp animation-delay-400">
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex -space-x-2">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 border-2 border-white flex items-center justify-center">
                    <Icons.PersonFill className="text-white text-sm" />
                  </div>
                ))}
              </div>
              <p className="text-gray-600 text-sm">Trusted by 500+ clients worldwide</p>
            </div>
            <p className="text-gray-700 leading-relaxed max-w-lg">
              We deliver cutting-edge tech solutions with premium satisfaction. 
              <a 
                href="#service" 
                onClick={(e) => handleScroll(e, 'service')}
                className="text-indigo-600 font-semibold hover:underline ml-1"
              >
                Discover our services →
              </a>
            </p>
          </div>
        </div>

        {/* Right Side - Image Section */}
        <div className="flex-1 relative h-64 md:h-screen overflow-hidden">
          <img 
            src={rbg1} 
            alt="Modern laptop workspace showcasing Almas Tech solutions" 
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
        </div>
      </div>

      {/* Mobile Quick Actions */}
      <div className="flex md:hidden justify-center gap-4 pb-8 px-4">
        <a
          href="#reviews"
          onClick={(e) => handleScroll(e, 'reviews')}
          className="flex-1 text-center font-semibold bg-white text-indigo-600 border-2 border-indigo-600 transform transition-transform duration-300 hover:scale-105 px-4 py-3 rounded-full shadow-md"
        >
          Read Reviews
        </a>
        <a
          href="#footer"
          onClick={(e) => handleScroll(e, 'footer')}
          className="flex-1 text-center font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-3 rounded-full shadow-md"
        >
          Get in Touch
        </a>
      </div>
    </div>
  );
};

export default Home;