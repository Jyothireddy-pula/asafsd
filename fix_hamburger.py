import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_header = """                <div className="flex items-center gap-4 md:hidden w-full">
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 -ml-2 text-zinc-400 hover:text-white"
                    >
                        <Menu size={24} />
                    </button>
                    <BotAvatar />
                    <span className="font-bold text-white text-lg truncate">Jyothi's Portfolio</span>
                </div>"""

new_header = """                <div className="flex items-center gap-4 md:hidden w-full relative">
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 -ml-2 text-cyan-400 hover:text-white relative"
                    >
                        <Menu size={28} />
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                    </button>
                    
                    {/* Animated Helper text for mobile users */}
                    {!isMobileMenuOpen && (
                        <div className="absolute left-10 top-10 flex items-center gap-2 animate-bounce">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 transform -rotate-45 -scale-x-100">
                                <path d="M5 12h14"></path>
                                <path d="m12 5 7 7-7 7"></path>
                            </svg>
                            <span className="text-xs font-bold text-cyan-400 bg-zinc-900/80 px-2 py-1 rounded-md border border-cyan-500/30 whitespace-nowrap">Tap for Menu!</span>
                        </div>
                    )}

                    <BotAvatar />
                    <span className="font-bold text-white text-lg truncate">Jyothi's Portfolio</span>
                </div>"""

content_lf = content_lf.replace(old_header, new_header)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
