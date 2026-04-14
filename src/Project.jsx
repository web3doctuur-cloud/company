import React, { useState } from 'react';
import * as Icons from 'react-bootstrap-icons';

const Project = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-featured online store with cart, payments, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB"],
      icon: "🛒",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Analytics Dashboard",
      description: "Real-time data visualization dashboard with interactive charts.",
      tech: ["React", "D3.js", "Firebase"],
      icon: "📊",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Mobile App UI",
      description: "Modern mobile application design with smooth animations.",
      tech: ["Figma", "React Native", "Redux"],
      icon: "📱",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      title: "CRM System",
      description: "Customer relationship management system for enterprises.",
      tech: ["React", "Express", "PostgreSQL"],
      icon: "🏢",
      gradient: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      title: "AI Chatbot",
      description: "Intelligent chatbot with natural language processing.",
      tech: ["Python", "TensorFlow", "React"],
      icon: "🤖",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Stunning portfolio with 3D animations and micro-interactions.",
      tech: ["Three.js", "React", "Tailwind"],
      icon: "🎨",
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-indigo-900 py-20 px-4" id="project">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-block px-4 py-1 bg-indigo-500/20 rounded-full text-indigo-300 font-semibold text-sm mb-4 backdrop-blur-sm">
            Our Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore some of our finest work that showcases our expertise and creativity.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative p-6">
                {/* Icon and Number */}
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl">{project.icon}</div>
                  <div className="text-3xl font-bold text-white/20">#{project.id}</div>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                
                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-white/10 rounded-full text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button 
                    className={`flex-1 bg-gradient-to-r ${project.gradient} text-white py-2 rounded-lg font-semibold text-sm transform transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2`}
                    onClick={() => window.open('#', '_blank')}
                  >
                    <Icons.Eye />
                    Live Demo
                  </button>
                  <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                    <Icons.Github className="text-white" />
                  </button>
                </div>
              </div>
              
              {/* Hover Overlay */}
              {hoveredProject === project.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-2 mx-auto">
            View All Projects
            <Icons.ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Project;