import React, { useState, useEffect, useCallback, useRef } from 'react';
import { INITIAL_WINDOWS, RESUME_DRIVE_LINK as DEFAULT_RESUME_LINK } from './constants';
import { WindowState } from './types';
import { Window } from './components/Window';
import ModernDashboard from './components/ModernDashboard';
import { Notepad } from './components/Notepad';
import { BootScreen } from './components/BootScreen';
import { Terminal } from './components/Terminal';
import { Explorer } from './components/Explorer';
import { Background3D } from './components/Background3D';
import { Monitor, HardDrive, LayoutGrid, Terminal as TerminalIcon, X, Sparkles, FileText, CheckCircle2, Link2, Eye, EyeOff } from 'lucide-react';
import { db } from './firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

const shortcutIds = ['portfolio', 'portfolio2', 'chatbot', 'analyze', 'resume', 'computer'];

const App = () => {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [hiddenShortcuts, setHiddenShortcuts] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('desktop_hidden_shortcuts');
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed.filter((id) => shortcutIds.includes(id)) : ['chatbot', 'analyze'];
      }
    } catch {
      // Use the requested default if saved settings cannot be read.
    }
    return ['chatbot', 'analyze'];
  });
  const [shortcutSettingsLoaded, setShortcutSettingsLoaded] = useState(false);
  const [shortcutSyncState, setShortcutSyncState] = useState<'loading' | 'saving' | 'saved' | 'error'>('loading');
  const lastSyncedHiddenShortcuts = useRef<string | null>(null);
  const [isShortcutAdminUnlocked, setIsShortcutAdminUnlocked] = useState(false);
  const [shortcutPassword, setShortcutPassword] = useState('');
  const [shortcutAuthError, setShortcutAuthError] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const [resumeLink, setResumeLink] = useState(DEFAULT_RESUME_LINK);

  // Listen to global resume link from Firestore
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'global'), (docSnap) => {
      const data = docSnap.exists() ? docSnap.data() : undefined;
      const remoteResumeLink = data?.resumeLink;
      if (typeof remoteResumeLink === 'string' && remoteResumeLink) {
        setResumeLink(remoteResumeLink);
        localStorage.setItem('custom_resume_link', remoteResumeLink);
      }

      const remoteHiddenShortcuts = data?.hiddenShortcuts;
      if (Array.isArray(remoteHiddenShortcuts)) {
        const syncedHiddenShortcuts = remoteHiddenShortcuts.filter(
          (id: unknown): id is string => typeof id === 'string' && shortcutIds.includes(id),
        );
        lastSyncedHiddenShortcuts.current = JSON.stringify(syncedHiddenShortcuts);
        setHiddenShortcuts(syncedHiddenShortcuts);
        localStorage.setItem('desktop_hidden_shortcuts', JSON.stringify(syncedHiddenShortcuts));
        setShortcutSyncState('saved');
      } else {
        lastSyncedHiddenShortcuts.current = null;
      }
      setShortcutSettingsLoaded(true);
    }, (error) => {
      console.error("Firestore listen error:", error);
      setShortcutSettingsLoaded(true);
      setShortcutSyncState('error');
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

  useEffect(() => {
    localStorage.setItem('desktop_hidden_shortcuts', JSON.stringify(hiddenShortcuts));
  }, [hiddenShortcuts]);

  useEffect(() => {
    if (!shortcutSettingsLoaded) return;

    const serializedShortcuts = JSON.stringify(hiddenShortcuts);
    if (serializedShortcuts === lastSyncedHiddenShortcuts.current) return;

    setShortcutSyncState('saving');
    void setDoc(doc(db, 'settings', 'global'), {
      resumeLink,
      hiddenShortcuts,
      updatedAt: new Date().toISOString(),
    }, { merge: true }).then(() => {
      lastSyncedHiddenShortcuts.current = serializedShortcuts;
      setShortcutSyncState('saved');
    }).catch((error) => {
      console.error('Could not save shortcut visibility globally', error);
      setShortcutSyncState('error');
    });
  }, [hiddenShortcuts, resumeLink, shortcutSettingsLoaded]);

  const toggleShortcutVisibility = (id: string) => {
    setHiddenShortcuts((current) => current.includes(id)
      ? current.filter((hiddenId) => hiddenId !== id)
      : [...current, id]);
  };

  const unlockShortcutManager = () => {
    if (shortcutPassword === '1585') {
      setIsShortcutAdminUnlocked(true);
      setShortcutPassword('');
      setShortcutAuthError(false);
      return;
    }
    setShortcutAuthError(true);
  };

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

  const saveLink = async () => {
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
              updatedAt: new Date().toISOString()
            }, { merge: true });

            setShowSaveSuccess(true);
            setTimeout(() => {
                setIsLinkInputOpen(false);
                setShowSaveSuccess(false);
            }, 1500);
          } catch (e) {
            console.error("Could not save to Firestore", e);
            alert("Failed to update globally. Please try again.");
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
    <div className="fixed inset-0 w-full h-[100dvh] overflow-hidden flex flex-col font-sans text-sm bg-black relative">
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
                className={`bg-[#ECE9D8] border-[3px] border-[#0055ea] rounded-t-lg shadow-[0_30px_60px_rgba(0,0,0,0.8)] w-full max-w-[450px] mx-4 overflow-hidden transform transition-all duration-300 ${showSaveSuccess ? 'scale-105' : 'scale-100'}`} 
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
                </div>
            </div>
        </div>
      )}

      <div 
        className={`flex-1 relative transition-opacity duration-1000 z-10 ${showDesktop ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setIsStartOpen(false)}
      >
        
        {/* Responsive Flex Layout for Icons to prevent overlapping on zoom */}
        <div className="absolute left-0 top-0 grid w-fit max-w-full grid-cols-2 content-start items-stretch gap-3 overflow-y-auto p-4 sm:grid-cols-3 sm:gap-4 sm:p-7 lg:grid-cols-6 lg:p-9 max-h-[calc(100dvh-42px)] z-10">
          {!hiddenShortcuts.includes('portfolio') && <DesktopIcon
            label="Interactive Showcase" 
            description="Dark, interactive portfolio"
            iconKind="portfolio"
            onClick={() => openWindow('portfolio', { initialAction: 'full-portfolio' })}
          />}
          {!hiddenShortcuts.includes('portfolio2') && <DesktopIcon
            label="Portfolio & CV"
            description="Projects, experience & skills"
            iconKind="portfolio2"
            href="/portfolio2/index.html"
          />}
          {!hiddenShortcuts.includes('chatbot') && <DesktopIcon
            label="AI Chatbot" 
            description="Ask about my work"
            iconKind="chatbot"
            onClick={() => openWindow('portfolio', { initialAction: 'chat' })}
          />}
          {!hiddenShortcuts.includes('analyze') && <DesktopIcon
            label="Analyze CV" 
            description="Resume insights"
            iconKind="analyze"
            onClick={() => openWindow('portfolio', { initialAction: 'analysis' })}
          />}
          {!hiddenShortcuts.includes('resume') && <DesktopIcon
            label="Resume.pdf" 
            description="View or download"
            iconKind="resume"
            onClick={handleOpenResume}
          />}
          {!hiddenShortcuts.includes('computer') && <DesktopIcon
            label="My Computer" 
            description="Browse files"
            iconKind="computer"
            onClick={() => openWindow('explorer')}
          />}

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
          <div className="grid grid-cols-2 gap-[2px] w-3.5 h-3.5 mr-1.5 shrink-0 select-none">
            <div className="bg-[#f25022] w-[6px] h-[6px] rounded-tl-[1px]"></div>
            <div className="bg-[#7fba00] w-[6px] h-[6px] rounded-tr-[1px]"></div>
            <div className="bg-[#00a4ef] w-[6px] h-[6px] rounded-bl-[1px]"></div>
            <div className="bg-[#ffb900] w-[6px] h-[6px] rounded-br-[1px]"></div>
          </div>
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
          <div className="absolute bottom-[30px] left-0 w-[min(92vw,28rem)] bg-white border-2 border-[#245DDA] rounded-t-lg shadow-2xl flex flex-col z-50">
            <div className="h-12 bg-[#245DDA] flex items-center gap-3 px-3">
              <div className="w-8 h-8 rounded border-2 border-white bg-orange-300 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jyothi" alt="avatar" />
              </div>
              <span className="text-white font-bold text-sm">Jyothi Reddy</span>
            </div>
            <div className="flex bg-white">
               <div className="w-[44%] py-2 space-y-1">
                 <StartMenuItem icon={<Monitor size={16} />} label="Interactive Showcase" onClick={() => { openWindow('portfolio', { initialAction: 'full-portfolio' }); setIsStartOpen(false); }} bold />
                 <StartMenuItem icon={<FileText size={16} />} label="Resume" onClick={() => { handleOpenResume(); setIsStartOpen(false); }} />
                 <StartMenuItem icon={<TerminalIcon size={16} />} label="Terminal" onClick={() => { openWindow('terminal'); setIsStartOpen(false); }} />
                 <div className="h-[1px] bg-gray-200 my-1 mx-2"></div>
                 <StartMenuItem icon={<HardDrive size={16} />} label="My Computer" onClick={() => { openWindow('explorer'); setIsStartOpen(false); }} />
               </div>
               <div className="min-w-0 flex-1 bg-[#D3E5FA] border-l border-[#95BDE7] p-2 flex flex-col text-xs text-[#1D3C6F]">
                  <div className="px-2 py-1 font-bold">Desktop shortcuts</div>
                  <div role={shortcutSyncState === 'error' ? 'alert' : undefined} className={`px-2 pb-1 text-[10px] ${shortcutSyncState === 'error' ? 'text-red-700' : 'text-[#476487]'}`}>
                    {shortcutSyncState === 'loading' && 'Loading shared shortcut settings…'}
                    {shortcutSyncState === 'saving' && 'Saving visibility across screens…'}
                    {shortcutSyncState === 'saved' && 'Visibility saved across screens.'}
                    {shortcutSyncState === 'error' && 'Could not save globally. Check your connection and try again.'}
                  </div>
                  {!isShortcutAdminUnlocked ? (
                    <form
                      className="px-2 py-2"
                      onSubmit={(event) => { event.preventDefault(); unlockShortcutManager(); }}
                    >
                      <label htmlFor="shortcut-admin-password" className="mb-1 block text-[11px] text-[#476487]">Admin password</label>
                      <input
                        id="shortcut-admin-password"
                        type="password"
                        inputMode="numeric"
                        autoComplete="off"
                        value={shortcutPassword}
                        onChange={(event) => { setShortcutPassword(event.target.value); setShortcutAuthError(false); }}
                        className="mb-2 w-full rounded border border-[#95BDE7] bg-white px-2 py-1.5 text-xs text-slate-800 outline-none focus:border-[#245DDA]"
                        placeholder="Enter password"
                      />
                      <button type="submit" className="w-full rounded border border-[#1D3C6F]/20 bg-white px-2 py-1.5 font-semibold hover:bg-[#eef5ff]">Unlock shortcuts</button>
                      {shortcutAuthError && <p role="alert" className="mt-1 text-[10px] text-red-700">Password not recognized.</p>}
                    </form>
                  ) : <>
                    {[
                    ['portfolio', 'Interactive Showcase'],
                    ['portfolio2', 'Portfolio & CV'],
                    ['chatbot', 'AI Chatbot'],
                    ['analyze', 'Analyze CV'],
                    ['resume', 'Resume.pdf'],
                    ['computer', 'My Computer'],
                  ].map(([id, label]) => {
                    const isHidden = hiddenShortcuts.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        disabled={!shortcutSettingsLoaded}
                        aria-label={`${isHidden ? 'Show' : 'Hide'} ${label} shortcut`}
                        onClick={() => toggleShortcutVisibility(id)}
                        className="flex w-full min-w-0 items-center justify-between gap-1 rounded px-2 py-2 text-left text-[11px] hover:bg-white/70 disabled:cursor-wait disabled:opacity-60"
                      >
                        <span className="truncate">{label}</span>
                        <span className="flex shrink-0 items-center gap-1 text-[10px] text-[#476487]">{isHidden ? <Eye size={12} /> : <EyeOff size={12} />}{isHidden ? 'Show' : 'Hide'}</span>
                      </button>
                    );
                  })}
                    <button type="button" onClick={() => setIsShortcutAdminUnlocked(false)} className="mt-1 border-t border-[#95BDE7] px-2 pt-2 text-left text-[10px] font-semibold text-[#476487] hover:text-[#1D3C6F]">Lock shortcut settings</button>
                  </>}
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ICON_SPRITE_POSITIONS: Record<string, string> = {
  portfolio: '0% 0%',
  portfolio2: '100% 0%',
  chatbot: '0% 50%',
  analyze: '100% 50%',
  resume: '0% 100%',
  computer: '100% 100%',
};

const DesktopIcon = ({ label, description, iconKind, onClick, href }: any) => (
  <div 
    className="group relative flex min-h-[128px] w-[clamp(8rem,12vw,10rem)] flex-col items-center justify-start gap-2 rounded-xl p-2 text-center transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90"
    role={href ? undefined : 'button'}
    tabIndex={href ? undefined : 0}
    aria-label={href ? undefined : `${label}. ${description}. Double-click to open.`}
    title={href ? `Open ${label}` : `Double-click to open ${label}`}
    onDoubleClick={onClick}
    onClick={(e) => {
        if (window.matchMedia('(max-width: 768px)').matches) {
            onClick(e);
        }
    }}
    onKeyDown={(e) => {
      if ((e.key === 'Enter' || e.key === ' ') && onClick) {
        e.preventDefault();
        onClick(e);
      }
    }}
  >
    <div className="relative grid h-[104px] w-[112px] shrink-0 place-items-center transition-transform duration-200 group-hover:-translate-y-1">
        <span
          aria-hidden="true"
          className="block h-[100px] w-[100px] bg-no-repeat"
          style={{
            backgroundImage: "url('/icons/desktop-shortcuts-3d.png')",
            backgroundSize: '200% 300%',
            backgroundPosition: ICON_SPRITE_POSITIONS[iconKind],
            filter: 'contrast(1.14) saturate(1.06)',
          }}
        />
    </div>

    <div className="flex min-h-[38px] w-full flex-col items-center justify-center gap-1">
        <div className="w-full rounded-lg border border-white/20 bg-slate-900/85 px-2 py-1.5 text-center text-xs font-semibold leading-tight tracking-tight text-white break-words shadow-sm transition-colors group-hover:bg-slate-900/95 sm:text-sm">
          {label}
        </div>
        <span className="text-[10px] font-medium leading-tight text-white [text-shadow:0_1px_3px_rgba(15,23,42,0.9)] sm:text-[11px]">{description}</span>
    </div>

    {href && <a href={href} aria-label={label} className="absolute inset-0 z-20 rounded-2xl" />}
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
