import React from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

const Terminal = ({ title = "terminal", children, className = "" }) => {
  const [isMaximized, setIsMaximized] = React.useState(false);

  return (
    <div className={`terminal-window ${className} ${isMaximized ? 'fixed inset-4 z-50' : ''}`}>
      <div className="terminal-header">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <TerminalIcon size={14} className="text-slate-400" />
          <span className="text-xs text-slate-300 font-mono">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMaximized(!isMaximized)}
            className="p-1 hover:bg-slate-700 rounded"
          >
            {isMaximized ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
          <button className="p-1 hover:bg-red-500/20 rounded">
            <X size={12} />
          </button>
        </div>
      </div>
      <div className="p-4 md:p-6">
        {children}
      </div>
    </div>
  );
};

export default Terminal;