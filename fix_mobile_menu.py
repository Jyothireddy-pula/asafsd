import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_header = """            {/* Header */}
            <div className="h-20 border-b border-zinc-900 flex items-center justify-between px-10 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-4 md:hidden">
                    <BotAvatar />
                    <span className="font-bold text-white text-lg">Jyothi's Portfolio</span>
                </div>"""

new_header = """            {/* Header */}
            <div className="h-20 border-b border-zinc-900 flex items-center justify-between px-6 md:px-10 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-4 md:hidden w-full">
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 -ml-2 text-zinc-400 hover:text-white"
                    >
                        <Menu size={24} />
                    </button>
                    <BotAvatar />
                    <span className="font-bold text-white text-lg truncate">Jyothi's Portfolio</span>
                </div>"""

content_lf = content_lf.replace(old_header, new_header)


# Add the Mobile Sidebar Overlay
# We can inject it right after `<div className="flex w-full h-full... ">` which is around line 2419

old_root_div = """  return (
    <div className="flex w-full h-full bg-[#09090b] text-zinc-100 font-sans overflow-hidden select-text cursor-auto">
        
        {/* Sidebar - Desktop Only */}"""

new_root_div = """  return (
    <div className="flex w-full h-full bg-[#09090b] text-zinc-100 font-sans overflow-hidden select-text cursor-auto">
        
        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-50 flex">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
                
                <aside className="relative w-[300px] max-w-[80vw] bg-zinc-950 border-r border-zinc-900 flex flex-col h-full shrink-0 shadow-2xl animate-in slide-in-from-left duration-300">
                     <div className="p-6">
                         <div className="flex justify-between items-center mb-10">
                             <button
                                 onClick={() => {
                                     resetChat();
                                     setIsMobileMenuOpen(false);
                                 }}
                                 className="flex-1 flex items-center gap-3 border border-zinc-800 rounded-lg px-5 py-3 text-base hover:bg-zinc-900 transition-colors text-zinc-100"
                             >
                                 <Plus size={20} />
                                 <span>New chat</span>
                             </button>
                             <button onClick={() => setIsMobileMenuOpen(false)} className="ml-4 p-2 text-zinc-400 hover:text-white">
                                <X size={24} />
                             </button>
                         </div>

                         <div className="text-xs font-bold text-zinc-500 px-2 mb-4">SHORTCUTS</div>
                         <div className="space-y-2 overflow-y-auto max-h-[50vh] custom-scrollbar-dark">
                             <button onClick={() => { handleShortcutClick('full-portfolio'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg mb-2">
                                 <Sparkles size={18} className="animate-pulse" /> My Portfolio
                             </button>
                             <button onClick={() => { handleShortcutClick('projects'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Layers size={18} /> Projects
                             </button>
                             <button onClick={() => { handleShortcutClick('experience'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Briefcase size={18} /> Experience
                             </button>
                             <button onClick={() => { handleShortcutClick('skills'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <PieChart size={18} /> Skills & Stats
                             </button>
                             <button onClick={() => { handleShortcutClick('education'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <GraduationCap size={18} /> Education
                             </button>
                             <button onClick={() => { handleShortcutClick('certifications'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Award size={18} /> Certifications
                             </button>
                             <button onClick={() => { handleShortcutClick('analysis'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Cpu size={18} /> Full CV Analysis
                             </button>
                             <button onClick={() => { handleShortcutClick('contact'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Mail size={18} /> Contact Me
                             </button>
                             <button onClick={() => { handleShortcutClick('cv-download'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Download size={18} /> Download Resume
                             </button>
                         </div>
                     </div>
                     <div className="mt-auto p-6 border-t border-slate-800 bg-zinc-950">
                         <button onClick={() => { onOpenPDF && onOpenPDF(); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white transition-colors text-left mb-4">
                             <FileText size={18} /> View Original CV
                         </button>
                         <div className="flex items-center gap-3 px-4 py-3 bg-[#111827]/40 rounded-xl border border-zinc-800">
                             <div className="w-10 h-10 shrink-0 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xs font-bold text-cyan-400">
                                 JR
                             </div>
                             <div className="overflow-hidden">
                                 <div className="text-sm font-semibold text-white truncate">Jyothi Reddy</div>
                                 <div className="text-[10px] text-cyan-400 flex items-center gap-1.5">
                                     <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                                     Available
                                 </div>
                             </div>
                         </div>
                     </div>
                </aside>
            </div>
        )}

        {/* Sidebar - Desktop Only */}"""

content_lf = content_lf.replace(old_root_div, new_root_div)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
