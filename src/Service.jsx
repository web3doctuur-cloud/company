import React, { useState } from 'react';
import canva from './assets/canv1.jpg';
import * as Icons from 'react-bootstrap-icons';

const Service = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      id: 1,
      icon: <Icons.Code className="text-5xl" />,
      title: 'Front-end Development',
      features: [
        'Responsive React applications',
        'Modern UI/UX implementations',
        'Performance optimization',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      icon: <Icons.HddStack className="text-5xl" />,
      title: 'Back-end Development',
      features: [
        'Node.js & Express APIs',
        'Database integration',
        'Authentication systems',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 3,
      icon: <Icons.Brush className="text-5xl" />,
      title: 'UI/UX Design',
      features: [
        'User-centered design',
        'Interactive prototypes',
        'Design systems',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 4,
      icon: <Icons.Gear className="text-5xl" />,
      title: 'DevOps Services',
      features: [
        'CI/CD pipelines',
        'Cloud deployment',
        'Monitoring & logging',
      ],
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="w-full relative overflow-hidden" id="service">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        <img
          src={canva}
          alt="Technology background"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 to-indigo-900/95" />
      </div>

      <div className="relative z-10 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header Section */}
          <div className="text-center mb-16 animate-fadeInUp">
            <div className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-indigo-300 font-semibold text-sm mb-4 border border-white/20">
              What We Offer
            </div>
            <h1 className="font-bold text-4xl md:text-5xl text-white mb-6">
              Our Premium Services
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We deliver excellence through innovative solutions tailored to your business needs.
              Let's collaborate and create something extraordinary together.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service) => (
              <div
                key={service.id}
                className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />
                
                {/* Icon */}
                <div className={`text-white mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                
                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 text-sm flex items-center gap-2">
                      <Icons.CheckCircle className="text-green-400 text-xs flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Learn More Button */}
                <button className="text-white text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <Icons.ArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
            <h2 className="text-2xl md:text-3xl text-white font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">
              Let's discuss how our services can help you achieve your goals.
            </p>
            <button 
              onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              Start a Project
              <Icons.ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;