import React, { useState, useEffect, useRef } from 'react';
import { Minus, Square, X } from 'lucide-react';
import { WindowState } from '../types';

interface WindowProps {
  window: WindowState;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize?: (id: string) => void;
  onFocus: (id: string) => void;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ window: windowState, onClose, onMinimize, onMaximize, onFocus, children }) => {
  const isModern = windowState.content === 'portfolio';
  const isLargeDoc = windowState.content === 'pdf'; 

  const getInitialDimensions = () => {
    if (typeof window === 'undefined') return { width: 800, height: 600 };
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    
    if (isModern) {
        return {
            width: Math.min(1000, vw * 0.95),
            height: Math.min(700, vh * 0.85)
        };
    } else if (isLargeDoc) {
        return {
            width: Math.min(850, vw * 0.90),
            height: Math.min(800, vh * 0.85)
        };
    } else {
        return {
            width: Math.min(600, vw * 0.90),
            height: Math.min(500, vh * 0.60)
        };
    }
  };

  const [position, setPosition] = useState(() => {
    if (typeof window === 'undefined') return { x: 50, y: 50 };
    const { width, height } = getInitialDimensions();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    
    const x = Math.round((vw - width) / 2);
    const y = Math.round((vh - height) / 2);

    // Exact center for critical apps, slight randomness for generic OS windows
    if (windowState.id === 'portfolio' || windowState.id === 'resume') {
        return { x: Math.max(0, x), y: Math.max(0, y) };
    }
    
    return { 
        x: Math.max(0, x + (Math.random() * 40 - 20)), 
        y: Math.max(0, y + (Math.random() * 40 - 20)) 
    };
  });

  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; initialX: number; initialY: number }>({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (windowState.isMaximized) return; // Disable dragging if maximized
    onFocus(windowState.id);
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPosition({
        x: dragRef.current.initialX + dx,
        y: dragRef.current.initialY + dy
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (windowState.isMinimized) return null;

  const currentDims = getInitialDimensions();
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMaximized = windowState.isMaximized || isMobile;

  // If maximized, override styles to fill the container
  const style = isMaximized ? {
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      borderRadius: 0,
      zIndex: windowState.zIndex
  } : {
      left: position.x,
      top: position.y,
      width: currentDims.width,
      height: currentDims.height,
      zIndex: windowState.zIndex,
      borderRadius: isModern ? '0.5rem' : '0.5rem 0.5rem 0 0'
  };

  return (
    <div
      className={`absolute flex flex-col shadow-xl overflow-hidden transition-all duration-200 ${isModern ? 'border-0 bg-[#0f1115] ring-1 ring-slate-700' : 'border border-[#0055ea] bg-[#ECE9D8]'} ${isMaximized ? '' : 'rounded-lg'}`}
      style={style}
      onClick={() => onFocus(windowState.id)}
    >
      {/* Title Bar */}
      <div
        className={`h-8 flex items-center justify-between px-2 select-none cursor-default shrink-0 ${
          isModern 
            ? 'bg-[#0a0c10] border-b border-slate-800' 
            : 'bg-gradient-to-r from-[#0058ee] via-[#3593ff] to-[#288eff]'
        }`}
        onMouseDown={handleMouseDown}
        onDoubleClick={() => onMaximize && onMaximize(windowState.id)}
        // Touch support for dragging
        onTouchStart={(e) => {
            if (isMaximized) return;
            onFocus(windowState.id);
            setIsDragging(true);
            dragRef.current = {
              startX: e.touches[0].clientX,
              startY: e.touches[0].clientY,
              initialX: position.x,
              initialY: position.y
            };
        }}
        onTouchMove={(e) => {
             if (!isDragging) return;
             const dx = e.touches[0].clientX - dragRef.current.startX;
             const dy = e.touches[0].clientY - dragRef.current.startY;
             setPosition({
               x: dragRef.current.initialX + dx,
               y: dragRef.current.initialY + dy
             });
        }}
        onTouchEnd={() => setIsDragging(false)}
      >
        <div className="flex items-center gap-2">
           {!isModern && windowState.content === 'notepad' && <img src="https://win98icons.alexmeub.com/icons/png/notepad-0.png" alt="icon" className="w-4 h-4" />}
           {!isModern && windowState.content === 'pdf' && <img src="https://win98icons.alexmeub.com/icons/png/pdf-0.png" alt="icon" className="w-4 h-4" />}
           <span className={`text-sm font-bold ${isModern ? 'text-slate-400' : 'text-white drop-shadow-md xp-text'}`}>
             {windowState.title}
           </span>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(windowState.id); }}
            className={`w-5 h-5 flex items-center justify-center rounded ${isModern ? 'hover:bg-slate-800 text-slate-400' : 'bg-[#0055ea] border border-white/50 text-white hover:bg-[#1e70ff]'}`}
          >
            <Minus size={12} strokeWidth={3} />
          </button>
          <button 
             onClick={(e) => { e.stopPropagation(); onMaximize && onMaximize(windowState.id); }}
             className={`w-5 h-5 flex items-center justify-center rounded ${isModern ? 'hover:bg-slate-800 text-slate-400' : 'bg-[#0055ea] border border-white/50 text-white hover:bg-[#1e70ff]'}`}
          >
            <Square size={10} strokeWidth={3} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(windowState.id); }}
            className={`w-5 h-5 flex items-center justify-center rounded ${isModern ? 'hover:bg-red-500/20 text-red-400' : 'bg-[#e81123] border border-white/50 text-white hover:bg-[#f34553]'}`}
          >
            <X size={12} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-hidden select-text cursor-auto">
        {children}
      </div>
    </div>
  );
};