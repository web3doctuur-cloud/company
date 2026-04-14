import React from 'react';
import imp from './assets/Imp.jpg';

const About = () => {
  const directors = [
    {
      name: 'John Doe',
      role: 'Chief Executive Officer',
      description: '16+ years of visionary leadership driving innovation and global expansion.',
      icon: '👔',
    },
    {
      name: 'Jane Smith',
      role: 'Chief Operating Officer',
      description: 'Operational excellence specialist ensuring seamless global delivery.',
      icon: '🎯',
    },
    {
      name: 'Michael Brown',
      role: 'Chief Technology Officer',
      description: 'Tech visionary leading digital transformation and AI initiatives.',
      icon: '💻',
    },
  ];

  const metrics = [
    { value: '99.9%', label: 'Accuracy Rate', color: 'from-blue-500 to-cyan-500' },
    { value: '100%', label: 'Client Satisfaction', color: 'from-green-500 to-emerald-500' },
    { value: '200%', label: 'Growth Rate', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-indigo-50 py-20" id="about">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        {/* About Section */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm mb-4">
            Our Legacy
          </div>
          <h1 className="font-bold text-4xl md:text-5xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            About Almas Tech
          </h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-700 text-lg leading-relaxed">
              Established in <span className="font-bold text-indigo-600">1457</span>, Almas Tech has upheld a reputation for excellence for centuries. 
              With a commitment to innovation, we continually evolve with the times, delivering cutting-edge solutions 
              that shape the future of technology.
            </p>
            <div className="mt-6 p-6 bg-white rounded-xl shadow-lg">
              <Icons.Quote className="text-indigo-600 text-3xl mb-3 mx-auto" />
              <p className="text-gray-600 italic">
                "Our success is attributed to the leadership and vision of our dedicated board of directors, 
                whose unwavering spirit and commitment have shaped Almas Tech into the global powerhouse it is today."
              </p>
            </div>
          </div>
        </div>

        {/* Directors Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Meet Our Leadership</h2>
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
            {directors.map((director, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl flex-1 max-w-sm mx-auto"
              >
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={imp} 
                    alt={`${director.name} - ${director.role} at Almas Tech`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {director.icon}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h2 className="text-xl font-bold text-gray-800 mb-1">{director.name}</h2>
                  <p className="text-indigo-600 font-semibold text-sm mb-3">{director.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{director.description}</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <button className="p-2 rounded-full bg-gray-100 hover:bg-indigo-100 transition-colors">
                      <Icons.Linkedin size={18} className="text-indigo-600" />
                    </button>
                    <button className="p-2 rounded-full bg-gray-100 hover:bg-indigo-100 transition-colors">
                      <Icons.Twitter size={18} className="text-indigo-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${metric.color} mb-4`}>
                {index === 0 && <Icons.CheckCircle className="text-white text-3xl" />}
                {index === 1 && <Icons.PeopleFill className="text-white text-3xl" />}
                {index === 2 && <Icons.GraphUp className="text-white text-3xl" />}
              </div>
              <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {metric.value}
              </h3>
              <p className="text-gray-600 font-semibold">{metric.label}</p>
              <div className="mt-4 w-12 h-1 bg-indigo-600 rounded-full mx-auto group-hover:w-24 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import * as Icons from 'react-bootstrap-icons';

export default About;