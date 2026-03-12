import React from 'react';
import { WALLPAPER_URL } from '../constants';

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 w-full h-full pointer-events-none overflow-hidden">
       {/* Wallpaper Image */}
       <div 
         className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-in-out scale-110 animate-subtle-zoom"
         style={{ backgroundImage: `url(${WALLPAPER_URL})` }}
       />
       
       {/* Tech Grid Overlay */}
       <div className="absolute inset-0 tech-grid opacity-[0.15]" />
       
       {/* Vignette Overlay */}
       <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40" />

       <style>{`
         @keyframes subtle-zoom {
           0%, 100% { transform: scale(1.1); }
           50% { transform: scale(1.15); }
         }
         .animate-subtle-zoom {
           animation: subtle-zoom 60s infinite ease-in-out;
         }
       `}</style>
    </div>
  );
};