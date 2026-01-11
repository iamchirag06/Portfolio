import React from 'react';

const SkillCard = ({ skill, index }) => {
  return (
    <div 
      className="group relative bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl hover:border-sky-500/50 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="absolute top-4 right-4 text-sky-400/20 group-hover:text-sky-400/40 transition">
        {skill.icon}
      </div>
      <div className="mt-6">
        <span className="font-mono text-sm text-white">{skill.name}</span>
        {skill.level && (
          <div className="mt-2 flex items-center justify-between">
            <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden mr-2">
              <div 
                className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <span className="text-xs text-slate-400 font-mono">{skill.level}%</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillCard;