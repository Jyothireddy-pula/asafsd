import re

filepath_dash = "./components/ModernDashboard.tsx"

with open(filepath_dash, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

# RP to JR
old_rp = """                         <div className="relative w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center font-mono font-black text-base text-white group-hover:text-cyan-400 transition-colors">
                             RP
                         </div>"""
new_jr = """                         <div className="relative w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center font-mono font-black text-base text-white group-hover:text-cyan-400 transition-colors">
                             JR
                         </div>"""
content = content.replace(old_rp, new_jr)

# Add scrolling container ID
old_parent = """                    <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar-dark bg-[#0d1117]">
                        <FullPortfolioView"""
new_parent = """                    <div id="portfolio-scroll-container" className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar-dark bg-[#0d1117] relative scroll-smooth">
                        <FullPortfolioView"""
content = content.replace(old_parent, new_parent)

# Scroll to top in FullPortfolioView
old_full_port_def = """const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);"""
new_full_port_def = """const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    
    useEffect(() => {
        const container = document.getElementById('portfolio-scroll-container');
        if (container) {
            container.scrollTop = 0;
        }
    }, []);"""
content = content.replace(old_full_port_def, new_full_port_def)

# Add Fixed Floating X Button for entire portfolio view + replace small sticky button with more visible one if needed
old_sticky_nav = """                     <button
                         onClick={onClose}
                         className="ml-3 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30"
                         title="Close Portfolio"
                     >
                         <X size={16} strokeWidth={2.5} />
                     </button>
                 </div>
                 </div>"""
                 
new_sticky_nav = """                     <button
                         onClick={onClose}
                         className="ml-3 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30"
                         title="Close Portfolio"
                     >
                         <X size={16} strokeWidth={2.5} />
                     </button>
                 </div>
                 </div>
                 
                 {/* Floating Fixed Exit Button */}
                 <button
                     onClick={onClose}
                     className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[500] p-3 md:p-4 bg-zinc-900 border border-red-500/50 hover:bg-red-500 text-red-400 hover:text-white rounded-full shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:scale-110 transition-all flex items-center justify-center group"
                     title="Exit Portfolio"
                 >
                     <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
                 </button>"""
                 
content = content.replace(old_sticky_nav, new_sticky_nav)


# App.tsx fixes
filepath_app = "./App.tsx"
with open(filepath_app, "r", encoding="utf-8") as f:
    content_app = f.read()

is_crlf_app = "\r\n" in content_app
content_app = content_app.replace("\r\n", "\n")

# Change grid to 2 columns for mobile
old_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 flex flex-row flex-wrap md:flex-col h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-4 sm:gap-6 md:gap-y-12 md:gap-x-20 select-none content-start items-start justify-start w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-2 md:mt-0">"""
new_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-2 md:flex md:flex-col h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-4 sm:gap-6 md:gap-y-12 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-2 md:mt-0">"""
content_app = content_app.replace(old_grid, new_grid)

# Adjust Desktop Icon labels text wrapping
old_label = """        <div className={`px-1 py-1 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-0 w-24 sm:w-28 md:w-auto md:min-w-[140px] tracking-tight text-[10px] sm:text-[11px] md:text-base leading-tight break-words"""
new_label = """        <div className={`px-2 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-0 w-full max-w-[130px] md:w-auto md:min-w-[140px] tracking-tight text-[11px] sm:text-[12px] md:text-base leading-tight whitespace-nowrap overflow-hidden text-ellipsis"""
content_app = content_app.replace(old_label, new_label)

with open(filepath_dash, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)

with open(filepath_app, "w", encoding="utf-8") as f:
    if is_crlf_app:
        f.write(content_app.replace("\n", "\r\n"))
    else:
        f.write(content_app)

print("Done scripts")
