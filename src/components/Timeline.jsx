import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Timeline = ({ experiences }) => {
  return (
    <div className="relative mt-12">
      {/* Timeline line */}
      <div className="absolute left-0 md:left-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/20 via-sky-500/50 to-sky-500/20"></div>
      
      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-8 relative group">
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/3 transform -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400 border-4 border-slate-900 z-10 group-hover:scale-125 transition-transform"></div>
            
            <div className="md:w-1/3 md:pr-12 md:text-right">
              <div className="sticky top-24">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-sky-400/10 text-sky-400 rounded-full text-xs font-mono mb-3">
                  <Calendar size={10} />
                  {exp.duration}
                </span>
                <h4 className="font-bold text-xl text-white flex items-center gap-2 md:justify-end">
                  <Briefcase size={16} />
                  {exp.company}
                </h4>
                <p className="text-slate-300 font-mono text-sm mt-1">{exp.role}</p>
                {exp.type && (
                  <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded">
                    <MapPin size={10} />
                    {exp.type}
                  </span>
                )}
              </div>
            </div>
            
            <div className="md:w-2/3 pl-0 md:pl-12">
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 hover:border-sky-500/30 transition-all group-hover:bg-slate-800/50">
                <ul className="space-y-3">
                  {exp.details.map((detail, i) => (
                    <li key={i} className="text-slate-300 text-sm flex items-start group/item">
                      <span className="text-sky-500 mr-3 mt-1 flex-shrink-0">▸</span>
                      <span className="group-hover/item:text-white transition">{detail}</span>
                    </li>
                  ))}
                </ul>
                
                {exp.tech && (
                  <div className="mt-6 pt-4 border-t border-slate-700/50">
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-900/50 text-slate-300 text-xs rounded-full font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;