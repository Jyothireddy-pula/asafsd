import React, { useEffect, useState } from 'react';
import { Github, Linkedin, FileText, Monitor, Sparkles } from 'lucide-react';

export const BootScreen = ({ onComplete, onReady }: { onComplete: () => void, onReady: () => void }) => {
  // steps:
  // 0: Initial focus on 'j'
  // 1: 'j' explodes/dissolves (Transition to Name)
  // 2: Reveal Full Name with Glitter Shine
  // 3: Blend (Black BG fades, wallpaper appears)
  // 4: Final Exit
  const [step, setStep] = useState(0);

  useEffect(() => {
    // 1. Initial wait on 'j'
    const t1 = setTimeout(() => setStep(1), 1200);

    // 2. Reveal the name with glitter
    const t2 = setTimeout(() => setStep(2), 2200);

    // 3. Start blending black to transparent (Reveals background)
    const t3 = setTimeout(() => setStep(3), 4500);

    // 4. Desktop ready (Desktop icons start appearing)
    const t4 = setTimeout(() => {
        onReady();
        setStep(4);
    }, 6500);

    // 5. Cleanup / Unmount
    const t5 = setTimeout(() => onComplete(), 8500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onReady, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none font-sans flex items-center justify-center overflow-hidden">
        
        {/* Layer 1: Solid Black Background Cover */}
        <div 
            className={`absolute inset-0 bg-black transition-opacity duration-[3000ms] ease-in-out z-0
            ${step >= 3 ? 'opacity-0' : 'opacity-100'}`} 
        />

        {/* Layer 2: The 'j' Energy Source */}
        <div className={`absolute transition-all duration-[1500ms] ease-out transform z-10
            ${step === 0 ? 'opacity-100 scale-100 blur-0' : 
              step === 1 ? 'opacity-0 scale-[5] blur-3xl rotate-45' : 'opacity-0 scale-[8] blur-3xl'}`}>
            <span className="text-[12rem] md:text-[18rem] font-bold text-white tracking-tighter" 
                  style={{ textShadow: '0 0 100px rgba(34,211,238,0.9)' }}>
                j
            </span>
        </div>

        {/* Layer 3: Main Professional Name Reveal */}
        <div className={`relative z-20 flex flex-col items-center justify-center transition-all duration-[2000ms]
            ${step >= 4 ? 'opacity-0 scale-105 blur-sm' : 
              step >= 2 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-20 blur-xl'}`}>
            
            <div className="relative mb-6">
                {/* Fixed clipping: added leading-tight and padding-bottom to h1 */}
                <h1 className="text-6xl md:text-9xl font-black tracking-tighter glitter-shine font-serif italic text-center drop-shadow-[0_10px_30px_rgba(34,211,238,0.4)] leading-tight pb-4">
                    jyothireddy pula.
                </h1>
                {/* Floating sparkles for innovation feel */}
                <div className={`absolute -top-16 -right-16 text-cyan-400 animate-pulse transition-opacity duration-1000 ${step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                    <Sparkles size={64} className="filter drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
                </div>
            </div>

            <div className={`flex flex-col items-center text-center transition-all duration-[1500ms] delay-500
                ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                
                <div className="space-y-4">
                    <p className="text-xl md:text-3xl text-white font-extrabold tracking-[0.25em] drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] uppercase">
                        COMPUTER SCIENCE AND ENGINEERING@VITAP
                    </p>
                    <div className="h-[2px] w-48 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto"></div>
                    <p className="text-lg md:text-2xl text-cyan-200 font-mono italic opacity-90 tracking-widest mt-2">
                        innovating through intelligence & design
                    </p>
                </div>

                {/* Decorative Professional Links (Visual only for boot) */}
                <div className={`flex gap-12 mt-16 transition-all duration-1000 delay-[1200ms]
                    ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                     {[Github, Linkedin, FileText, Monitor].map((Icon, idx) => (
                        <div key={idx} className="p-4 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-cyan-400 transition-colors">
                            <Icon size={28} />
                        </div>
                     ))}
                </div>
            </div>
        </div>

        {/* Ambient Bloom Effect */}
        <div className={`absolute inset-0 bg-cyan-900/10 pointer-events-none transition-opacity duration-[3000ms] ${step >= 2 && step < 4 ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  );
};