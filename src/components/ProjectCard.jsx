// src/components/ProjectCard.jsx
import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
      <div className="flex justify-between items-start mb-6">
        <div className="text-blue-400 text-3xl">
          <span role="img" aria-label="folder">📁</span>
        </div>
        <div className="flex gap-3">
          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
              title="View on GitHub"
            >
              <Github size={18} />
            </a>
          )}
          {project.live && (
            <a 
              href={project.live} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition"
              title="Live Demo"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-3 text-white">
        {project.title}
      </h3>
      
      <p className="text-gray-300 mb-4 leading-relaxed">
        {project.desc}
      </p>
      
      {/* Tech stack badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech, i) => (
          <span 
            key={i} 
            className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs font-mono hover:bg-gray-700 transition"
          >
            {tech}
          </span>
        ))}
      </div>
      
      {/* Live demo button */}
      {project.live && (
        <a 
          href={project.live} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          <ExternalLink size={16} />
          View Live Demo
        </a>
      )}
    </div>
  );
};

export default ProjectCard;