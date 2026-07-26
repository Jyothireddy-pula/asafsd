import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_start = """const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {
    
    return (
    <div id="full-portfolio-view" className="flex flex-col w-full relative animate-fadeIn">"""

new_start = """const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    
    const navItems = [
        { name: 'About', id: 'about', icon: <User size={13} />, num: '01' },
        { name: 'Projects', id: 'projects', icon: <Code size={13} />, num: '02' },
        { name: 'Skills', id: 'skills', icon: <Cpu size={13} />, num: '03' },
        { name: 'Experience', id: 'experience', icon: <Briefcase size={13} />, num: '04' },
        { name: 'Achievements', id: 'achievements', icon: <Trophy size={13} />, num: '05' },
        { name: 'Certifications', id: 'certifications', icon: <Award size={13} />, num: '06' },
        { name: 'Contact', id: 'contact', icon: <Mail size={13} />, num: '07' }
    ];

    const scrollToSection = (id: string) => {
        setIsMobileNavOpen(false);
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    };

    return (
    <div id="full-portfolio-view" className="flex flex-col w-full relative animate-fadeIn">
        {/* Mobile Navigation Menu Overlay */}
        {isMobileNavOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
                    onClick={() => setIsMobileNavOpen(false)}
                ></div>
                
                <aside className="relative w-[300px] max-w-[80vw] bg-zinc-950 border-r border-zinc-900 flex flex-col h-full shrink-0 shadow-2xl animate-in slide-in-from-left duration-300">
                     <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
                         <span className="font-bold text-white text-lg">Menu</span>
                         <button onClick={() => setIsMobileNavOpen(false)} className="p-2 text-zinc-400 hover:text-white">
                             <X size={24} />
                         </button>
                     </div>
                     <div className="p-4 space-y-2 overflow-y-auto">
                        {navItems.map(item => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.id)}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium"
                            >
                                <span className="text-[10px] font-mono text-cyan-500/60 font-medium w-4">{item.num}</span>
                                {item.icon}
                                <span>{item.name}</span>
                            </button>
                        ))}
                        
                        {onBackToChat && (
                             <button
                                 onClick={onBackToChat}
                                 className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-sm text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg"
                             >
                                 <MessageSquare size={18} className="text-zinc-950" /> Back to AI Agent
                             </button>
                        )}
                        <button
                            onClick={onClose}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-all text-left font-medium"
                        >
                            <ExternalLink size={18} /> Close Portfolio
                        </button>
                     </div>
                </aside>
            </div>
        )}"""

content_lf = content_lf.replace(old_start, new_start)

# Now modify the sticky header nav part
old_header = """            <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-16 py-4 flex items-center justify-between">
                 <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth', block: 'center'})}
                 >"""

new_header = """            <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-16 py-4 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                     <button 
                         onClick={() => setIsMobileNavOpen(true)}
                         className="lg:hidden p-2 -ml-2 text-cyan-400 hover:text-white relative"
                     >
                         <Menu size={28} />
                         <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                         <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                     </button>
                     <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth', block: 'center'})}
                     >"""
content_lf = content_lf.replace(old_header, new_header)

old_nav = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 
                 <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/60 p-1 rounded-full border border-zinc-800/80 backdrop-blur-md">
                     {[
                         { name: 'About', id: 'about', icon: <User size={13} />, num: '01' },
                         { name: 'Projects', id: 'projects', icon: <Code size={13} />, num: '02' },
                         { name: 'Skills', id: 'skills', icon: <Cpu size={13} />, num: '03' },
                         { name: 'Experience', id: 'experience', icon: <Briefcase size={13} />, num: '04' },
                         { name: 'Achievements', id: 'achievements', icon: <Trophy size={13} />, num: '05' },
                         { name: 'Certifications', id: 'certifications', icon: <Award size={13} />, num: '06' },
                         { name: 'Contact', id: 'contact', icon: <Mail size={13} />, num: '07' }
                     ].map(item => (
                         <button
                             key={item.name}
                             onClick={() => document.getElementById(item.id)?.scrollIntoView({behavior: 'smooth', block: 'start'})}
                            className="px-3.5 py-1.5 rounded-full text-[11px] font-bold text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all flex items-center gap-1.5 border border-transparent hover:border-cyan-500/10"
                         >
                             <span className="text-[9px] font-mono text-cyan-500/60 font-medium">{item.num}</span>
                             {item.icon}
                             <span>{item.name}</span>
                         </button>
                     ))}
                 </nav>"""

new_nav = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 </div>
                 
                 <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/60 p-1 rounded-full border border-zinc-800/80 backdrop-blur-md">
                     {navItems.map(item => (
                         <button
                             key={item.name}
                             onClick={() => scrollToSection(item.id)}
                            className="px-3.5 py-1.5 rounded-full text-[11px] font-bold text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all flex items-center gap-1.5 border border-transparent hover:border-cyan-500/10"
                         >
                             <span className="text-[9px] font-mono text-cyan-500/60 font-medium">{item.num}</span>
                             {item.icon}
                             <span>{item.name}</span>
                         </button>
                     ))}
                 </nav>"""

content_lf = content_lf.replace(old_nav, new_nav)

# Add close button to the FullPortfolioView on mobile because it's full screen and there's no way to close except "Let's Talk" (maybe?)
old_close = """                 <div className="flex items-center gap-3">
                     {onBackToChat && (
                         <button"""

new_close = """                 <div className="flex items-center gap-3">
                     <button
                         onClick={onClose}
                         className="lg:hidden p-2 text-zinc-400 hover:text-red-400 transition-colors"
                     >
                         <ExternalLink size={20} />
                     </button>
                     {onBackToChat && (
                         <button"""
                         
content_lf = content_lf.replace(old_close, new_close)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
