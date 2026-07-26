import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_btns = """                     <button
                         onClick={onClose}
                         className="lg:hidden p-2 text-zinc-400 hover:text-red-400 transition-colors"
                     >
                         <ExternalLink size={20} />
                     </button>
                     {onBackToChat && (
                         <button
                             onClick={onBackToChat}
                            className="relative group overflow-hidden px-4 py-2.5 rounded-full text-xs font-bold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/30 hover:text-cyan-400 transition-all flex items-center gap-1.5 shadow-sm"
                         >
                            <MessageSquare size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                            <span>Ask AI</span>
                         </button>
                     )}
                     <button
                         onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                        className="relative group px-5 py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-md shadow-cyan-500/10 flex items-center gap-1 hover:shadow-cyan-500/20"
                     >
                        <span>Let's Talk</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </button>"""

new_btns = """                     {onBackToChat && (
                         <button
                             onClick={onBackToChat}
                            className="hidden md:flex relative group overflow-hidden px-4 py-2.5 rounded-full text-xs font-bold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/30 hover:text-cyan-400 transition-all items-center gap-1.5 shadow-sm"
                         >
                            <MessageSquare size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                            <span>Ask AI</span>
                         </button>
                     )}
                     <button
                         onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                        className="hidden md:flex relative group px-5 py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-md shadow-cyan-500/10 items-center gap-1 hover:shadow-cyan-500/20"
                     >
                        <span>Let's Talk</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </button>
                     <button
                         onClick={onClose}
                         className="p-2 ml-1 md:ml-3 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30"
                         title="Close Portfolio"
                     >
                         <X size={20} strokeWidth={2.5} />
                     </button>"""

content_lf = content_lf.replace(old_btns, new_btns)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
