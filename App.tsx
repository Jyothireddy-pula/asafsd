import React, { useState, useEffect, useCallback } from 'react';
import { INITIAL_WINDOWS, RESUME_DRIVE_LINK as DEFAULT_RESUME_LINK } from './constants';
import { WindowState } from './types';
import { Window } from './components/Window';
import ModernDashboard from './components/ModernDashboard';
import { Notepad } from './components/Notepad';
import { BootScreen } from './components/BootScreen';
import { Terminal } from './components/Terminal';
import { Explorer } from './components/Explorer';
import { Background3D } from './components/Background3D';
import { Monitor, HardDrive, LayoutGrid, Terminal as TerminalIcon, X, Sparkles, FileText, CheckCircle2, Link2, Brain, LogIn } from 'lucide-react';
import { db, auth, googleProvider, signInWithPopup, onAuthStateChanged, User } from './firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

const ADMIN_EMAIL = "jyothireddypula@gmail.com";

const App = () => {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [user, setUser] = useState<User | null>(null);
  
  const [resumeLink, setResumeLink] = useState(DEFAULT_RESUME_LINK);

  // Listen to global resume link from Firestore
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'global'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.resumeLink) {
          setResumeLink(data.resumeLink);
          localStorage.setItem('custom_resume_link', data.resumeLink);
        }
      }
    }, (error) => {
      console.error("Firestore listen error:", error);
    });

    return () => unsub();
  }, []);

  // Track Auth State
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const [isLinkInputOpen, setIsLinkInputOpen] = useState(false);
  const [tempLinkInput, setTempLinkInput] = useState('');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const [isBooting, setIsBooting] = useState(true);
  const [showDesktop, setShowDesktop] = useState(false);

  const handleBootReady = useCallback(() => {
    setShowDesktop(true);
  }, []);

  const handleBootComplete = useCallback(() => {
    setIsBooting(false);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const bringToFront = (id: string) => {
    setActiveId(id);
    setWindows(prev => prev.map(w => ({
      ...w,
      zIndex: w.id === id ? 50 : (w.zIndex > 10 ? 10 : w.zIndex)
    })));
  };

  const openWindow = (id: string, data?: any) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        const isPortfolio = id === 'portfolio';
        return { 
            ...w, 
            isOpen: true, 
            isMinimized: false, 
            isMaximized: isPortfolio ? true : w.isMaximized,
            zIndex: 50,
            data: data || w.data
        };
      }
      return { ...w, zIndex: 10 };
    }));
    setActiveId(id);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false, isMaximized: false } : w));
    if (activeId === id) setActiveId(null);
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    if (activeId === id) setActiveId(null);
  };

  const toggleMaximize = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const toggleStart = () => setIsStartOpen(!isStartOpen);

  const handleOpenResume = () => {
    // Critical: Always use the latest state resumeLink
    window.open(resumeLink, '_blank');
  };

  const handleEditResumeLink = () => {
      setTempLinkInput(resumeLink);
      setIsLinkInputOpen(true);
      setShowSaveSuccess(false);
  };

  const handleAdminLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please try again.");
    }
  };

  const saveLink = async () => {
      if (!user || user.email !== ADMIN_EMAIL) {
          alert("Unauthorized. Please login with the admin account to save changes.");
          return;
      }

      let newLink = tempLinkInput;
      if (newLink && newLink.trim() !== "") {
          newLink = newLink.trim();
          if (!/^https?:\/\//i.test(newLink)) {
              newLink = 'https://' + newLink;
          }
          
          try {
            // Save to Firestore for global persistence
            await setDoc(doc(db, 'settings', 'global'), {
              resumeLink: newLink,
              updatedAt: new Date().toISOString(),
              updatedBy: user.uid
            });

            setShowSaveSuccess(true);
            setTimeout(() => {
                setIsLinkInputOpen(false);
                setShowSaveSuccess(false);
            }, 1500);
          } catch (e) {
            console.error("Could not save to Firestore", e);
            alert("Permission denied. Ensure you are logged in with the correct admin email.");
          }
      } else {
          alert("Please enter a valid link.");
      }
  };

  const handleClockClick = (e: React.MouseEvent) => {
      // Hidden shortcut: Triple click clock to edit resume link
      if (e.detail === 3) {
          handleEditResumeLink();
      }
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col font-sans text-sm bg-black relative">
      <Background3D />

      {isBooting && (
        <BootScreen 
            onReady={handleBootReady}
            onComplete={handleBootComplete} 
        />
      )}

      {/* Advanced Admin Link Editor Modal */}
      {isLinkInputOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md transition-all duration-300" onClick={() => !showSaveSuccess && setIsLinkInputOpen(false)}>
            <div 
                className={`bg-[#ECE9D8] border-[3px] border-[#0055ea] rounded-t-lg shadow-[0_30px_60px_rgba(0,0,0,0.8)] w-[450px] overflow-hidden transform transition-all duration-300 ${showSaveSuccess ? 'scale-105' : 'scale-100'}`} 
                onClick={e => e.stopPropagation()}
                style={{ fontFamily: 'Tahoma, sans-serif' }}
            >
                <div className="bg-gradient-to-r from-[#0058ee] via-[#3593ff] to-[#288eff] px-4 py-2 flex justify-between items-center select-none">
                    <div className="flex items-center gap-2">
                         <Sparkles size={16} className="text-yellow-300 animate-pulse" />
                         <span className="text-white font-bold text-sm drop-shadow-md">System Administrator: Link Management</span>
                    </div>
                    {!showSaveSuccess && (
                        <button 
                            onClick={() => setIsLinkInputOpen(false)} 
                            className="bg-[#e81123] text-white rounded-[3px] p-0.5 border border-white/40 hover:bg-[#f34553] shadow-sm flex items-center justify-center w-6 h-6"
                        >
                            <X size={16} strokeWidth={3} />
                        </button>
                    )}
                </div>
                
                <div className="p-8 bg-[#ECE9D8] flex flex-col gap-6 relative">
                    {showSaveSuccess ? (
                        <div className="flex flex-col items-center justify-center py-10 animate-in fade-in zoom-in duration-500">
                            <CheckCircle2 size={64} className="text-green-600 mb-4 animate-bounce" />
                            <p className="text-xl font-bold text-green-800">Link Updated Globally!</p>
                            <p className="text-sm text-gray-600 mt-2 italic">Syncing across all devices...</p>
                        </div>
                    ) : (
                        <>
                            {(!user || user.email !== ADMIN_EMAIL) ? (
                                <div className="flex flex-col items-center gap-4 py-4">
                                    <div className="bg-amber-100 border-l-4 border-amber-500 p-4 w-full">
                                        <p className="text-xs text-amber-800 font-bold">Admin Authentication Required</p>
                                        <p className="text-[10px] text-amber-700 mt-1">You must be logged in as {ADMIN_EMAIL} to modify global settings.</p>
                                    </div>
                                    <button 
                                        onClick={handleAdminLogin}
                                        className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-400 rounded shadow-sm hover:bg-gray-50 active:shadow-inner transition-all"
                                    >
                                        <LogIn size={18} className="text-blue-600" />
                                        <span className="text-sm font-bold text-gray-700">Login with Google</span>
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-start gap-6">
                                        <div className="bg-white p-3 rounded-xl shadow-inner border border-gray-300">
                                            <Link2 size={40} className="text-blue-600" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                             <p className="text-base text-black font-bold">Configure Global Resume Resource</p>
                                             <p className="text-xs text-gray-600 leading-relaxed">
                                                This change will propagate to all users and devices instantly.
                                             </p>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-2 space-y-2">
                                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">Drive / Hosting URL:</label>
                                        <div className="relative group">
                                            <input 
                                                type="text" 
                                                value={tempLinkInput} 
                                                onChange={e => setTempLinkInput(e.target.value)}
                                                className="w-full border-2 border-[#7F9DB9] px-4 py-3 text-sm text-black outline-none focus:border-[#0055ea] bg-white shadow-inner font-mono"
                                                autoFocus
                                                placeholder="https://drive.google.com/..."
                                                onKeyDown={e => e.key === 'Enter' && saveLink()}
                                            />
                                            <div className="absolute inset-0 border-blue-400/20 border-2 pointer-events-none group-focus-within:animate-pulse"></div>
                                        </div>
                                        <p className="text-[10px] text-gray-500 italic">Example: Google Drive, Dropbox, or a personal website link.</p>
                                    </div>
                                    
                                    <div className="flex justify-end gap-3 mt-4 border-t border-gray-300 pt-6">
                                        <button onClick={saveLink} className="px-8 py-2 bg-gradient-to-b from-[#f8f8f8] to-[#e6e6e6] border-2 border-[#707070] shadow-[inset_1px_1px_0px_white] text-sm font-bold text-black rounded-[3px] hover:from-white hover:to-gray-100 transition-all active:shadow-inner">SAVE GLOBALLY</button>
                                        <button onClick={() => setIsLinkInputOpen(false)} className="px-8 py-2 bg-gradient-to-b from-[#f8f8f8] to-[#e6e6e6] border-2 border-[#707070] shadow-[inset_1px_1px_0px_white] text-sm text-black rounded-[3px] hover:opacity-80 transition-all">CANCEL</button>
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
      )}

      <div 
        className={`flex-1 relative transition-opacity duration-1000 z-10 ${showDesktop ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setIsStartOpen(false)}
      >
        
        {/* Responsive Flex Layout for Icons to prevent overlapping on zoom */}
        <div className="absolute top-0 left-0 p-6 md:p-12 flex flex-col flex-wrap h-[calc(100vh-80px)] gap-y-16 gap-x-20 select-none content-start overflow-visible">
          <DesktopIcon 
            label="My Portfolio" 
            isFeatured
            customImage="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png"
            onClick={() => openWindow('portfolio')}
          />
          <DesktopIcon 
            label="Analyze CV" 
            isFeatured
            icon={<Brain className="text-white drop-shadow-md bg-violet-600/80 p-2 rounded-lg" size={64} />}
            onClick={() => openWindow('portfolio', { initialAction: 'analysis' })}
          />
          <DesktopIcon 
            label="Resume.pdf" 
            isFeatured
            icon={<ResumeIcon size={80} />} 
            onClick={handleOpenResume}
          />
          <DesktopIcon 
            label="My Computer" 
            onClick={() => openWindow('explorer')}
            customImage="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png"
          />
          <DesktopIcon 
             label="Terminal"
             icon={<TerminalIcon className="text-white drop-shadow-md bg-black/80 p-2 rounded-lg" size={64} />}
             onClick={() => openWindow('terminal')}
          />
          <DesktopIcon 
             label="Recycle Bin"
             customImage="https://win98icons.alexmeub.com/icons/png/recycle_bin_empty-4.png"
          />
        </div>

        {windows.map(win => win.isOpen && (
          <Window 
            key={win.id} 
            window={win} 
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onMaximize={toggleMaximize}
            onFocus={bringToFront}
          >
            {win.content === 'portfolio' && (
                <ModernDashboard 
                    onClose={() => closeWindow(win.id)} 
                    onOpenPDF={handleOpenResume}
                    resumeLink={resumeLink}
                    initialAction={win.data?.initialAction}
                />
            )}
            {win.content === 'notepad' && <Notepad />}
            {win.content === 'terminal' && (
                <Terminal 
                    onOpenWindow={openWindow} 
                    onClose={() => closeWindow(win.id)} 
                    resumeLink={resumeLink} 
                />
            )}
            {win.content === 'explorer' && (
                <Explorer 
                    onOpenWindow={openWindow} 
                    resumeLink={resumeLink}
                    onEditResumeLink={handleEditResumeLink}
                />
            )}
          </Window>
        ))}
      </div>

      <div className={`h-[30px] bg-[#245DDA] border-t-[2px] border-[#3980F4] flex items-center justify-between px-0 relative z-50 transition-transform duration-1000 select-none ${showDesktop ? 'translate-y-0' : 'translate-y-full'}`}>
        <div 
          className="h-full bg-gradient-to-b from-[#38893d] to-[#256f2a] px-4 flex items-center gap-1 rounded-r-xl shadow-[2px_0_5px_rgba(0,0,0,0.5)] cursor-pointer hover:brightness-110 active:brightness-90 transition-all ml-0 italic font-bold text-white text-lg xp-text"
          onClick={(e) => {
            e.stopPropagation();
            toggleStart();
          }}
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e2/Windows_logo_and_wordmark_-_2001-2006.svg" className="w-5 h-5 bg-white rounded-full p-0.5" />
          start
        </div>

        <div className="flex-1 flex items-center px-2 gap-1 overflow-x-auto h-full">
           {windows.filter(w => w.isOpen).map(win => (
             <div 
               key={win.id}
               className={`h-[24px] max-w-[150px] min-w-[120px] px-2 flex items-center gap-2 rounded text-xs cursor-pointer select-none transition-colors
                 ${!win.isMinimized && activeId === win.id 
                    ? 'bg-[#1e52b7] text-white shadow-inner border border-black/30' 
                    : 'bg-[#3c81f3] text-white hover:bg-[#5294ff] shadow-md'
                 }`}
               onClick={() => {
                 if (win.isMinimized) openWindow(win.id);
                 else if (activeId === win.id) minimizeWindow(win.id);
                 else bringToFront(win.id);
               }}
             >
                {win.content === 'terminal' ? <TerminalIcon size={12} /> : <Monitor size={12} />}
                <span className="truncate">{win.title}</span>
             </div>
           ))}
        </div>

        <div 
            className="h-full bg-[#0b76e0] border-l border-[#1290e6] px-3 flex items-center gap-2 text-white text-xs shadow-inner cursor-default select-none active:bg-[#095cb3]"
            onClick={handleClockClick} 
            title="System Time (Triple-click to edit resume link)"
        >
           <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center text-[10px] text-black font-bold">!</div>
           <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        {isStartOpen && (
          <div className="absolute bottom-[30px] left-0 w-64 bg-white border-2 border-[#245DDA] rounded-t-lg shadow-2xl flex flex-col z-50">
            <div className="h-12 bg-[#245DDA] flex items-center gap-3 px-3">
              <div className="w-8 h-8 rounded border-2 border-white bg-orange-300 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jyothi" alt="avatar" />
              </div>
              <span className="text-white font-bold text-sm">Jyothi Reddy</span>
            </div>
            <div className="flex bg-white">
               <div className="flex-1 py-2 space-y-1">
                 <StartMenuItem icon={<Monitor size={16} />} label="Portfolio" onClick={() => { openWindow('portfolio'); setIsStartOpen(false); }} bold />
                 <StartMenuItem icon={<FileText size={16} />} label="Resume" onClick={() => { handleOpenResume(); setIsStartOpen(false); }} />
                 <StartMenuItem icon={<TerminalIcon size={16} />} label="Terminal" onClick={() => { openWindow('terminal'); setIsStartOpen(false); }} />
                 <div className="h-[1px] bg-gray-200 my-1 mx-2"></div>
                 <StartMenuItem icon={<HardDrive size={16} />} label="My Computer" onClick={() => { openWindow('explorer'); setIsStartOpen(false); }} />
               </div>
               <div className="w-24 bg-[#D3E5FA] border-l border-[#95BDE7] py-2 flex flex-col text-xs text-[#1D3C6F]">
                  <div className="px-2 py-1 font-bold">My Documents</div>
                  <div className="mt-auto px-2 py-2 flex items-center gap-1 hover:bg-[#2F71CD] hover:text-white cursor-pointer">
                     <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
                     Log Off
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ResumeIcon = ({ size = 48 }: { size?: number }) => (
    <div className="relative drop-shadow-2xl transition-transform" style={{ width: size, height: size * 1.2 }}>
        <div className="absolute inset-0 bg-white rounded-md border border-gray-300 shadow-xl flex flex-col overflow-hidden">
             <div className="h-[25%] bg-[#DA251C] w-full flex items-center justify-center">
             </div>
             <div className="flex-1 p-[10%] space-y-[10%]">
                 <div className="h-[8%] w-[80%] bg-gray-300 rounded-sm"></div>
                 <div className="h-[8%] w-[90%] bg-gray-300 rounded-sm"></div>
                 <div className="h-[8%] w-[70%] bg-gray-300 rounded-sm"></div>
                 <div className="h-[8%] w-[85%] bg-gray-300 rounded-sm"></div>
             </div>
        </div>
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 bg-white text-[#DA251C] font-black text-xs md:text-sm px-2 rounded-lg shadow-lg border-2 border-[#DA251C] leading-none py-1">
            CV
        </div>
        <div className="absolute top-0 right-0 w-[25%] h-[25%] bg-gradient-to-bl from-gray-200 to-white transform shadow-sm" style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}></div>
    </div>
);

const DesktopIcon = ({ label, icon, onClick, customImage, isFeatured }: any) => (
  <div 
    className={`flex flex-col items-center group cursor-pointer p-2 rounded-2xl transition-all duration-300 relative
      ${isFeatured ? 'z-10' : 'hover:bg-white/10'}`}
    onDoubleClick={onClick}
    onClick={(e) => {
        if (window.matchMedia('(max-width: 768px)').matches) {
            onClick(e);
        }
    }}
  >
    {/* Icon Container with special effects for featured ones */}
    <div className={`relative p-4 rounded-3xl transition-all duration-500 flex items-center justify-center
        ${isFeatured ? 'featured-app-pulse bg-cyan-900/10' : ''}`}>
        {customImage ? <img src={customImage} alt={label} className={`w-[60px] h-[60px] md:w-[90px] md:h-[90px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.7)] ${isFeatured ? 'filter brightness-125 scale-110' : ''}`} /> : icon}
        {isFeatured && (
            <div className="absolute -top-4 -right-4 bg-cyan-400 text-black p-2 rounded-full shadow-[0_0_30px_rgba(34,211,238,1)] animate-pulse border-2 border-white">
                <Sparkles size={22} strokeWidth={3} />
            </div>
        )}
    </div>

    {/* Labels Container - Ensured visibility and no overlap */}
    <div className="mt-4 flex flex-col items-center gap-2">
        <div className={`px-5 py-2 rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[140px] tracking-tight
          ${isFeatured 
            ? 'text-lg text-white bg-black/80 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.7)]' 
            : 'text-sm text-gray-100 bg-black/60 border-transparent group-hover:bg-[#0055ea] group-hover:border-[#3980F4]'}`}>
          <span className={isFeatured ? 'glitter-shine' : ''}>{label}</span>
        </div>
        
        {isFeatured && (
            <div className="bg-gradient-to-r from-red-600 to-red-800 px-4 py-1 rounded-full border border-white/30 shadow-[0_4px_10px_rgba(0,0,0,0.5)] transform -rotate-1">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white whitespace-nowrap drop-shadow-md">
                    MOST IMPORTANT
                </span>
            </div>
        )}
    </div>
  </div>
);

const StartMenuItem = ({ icon, label, onClick, bold }: any) => (
  <div 
    className="px-2 py-1 flex items-center gap-2 hover:bg-[#2F71CD] hover:text-white cursor-pointer text-gray-800 text-xs"
    onClick={onClick}
  >
    {icon}
    <span className={bold ? 'font-bold' : ''}>{label}</span>
  </div>
);

export default App;