import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

# Remove X next to Jyothi Reddy
old_header = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                     <button
                         onClick={onClose}
                         className="ml-3 p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30"
                         title="Close Portfolio"
                     >
                         <X size={16} strokeWidth={2.5} />
                     </button>
                 </div>
                 </div>"""
new_header = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 </div>"""
content = content.replace(old_header, new_header)

# Remove floating X
old_floating = """                 {/* Floating Fixed Exit Button */}
                 <button
                     onClick={onClose}
                     className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[500] p-3 md:p-4 bg-zinc-900 border border-red-500/50 hover:bg-red-500 text-red-400 hover:text-white rounded-full shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:scale-110 transition-all flex items-center justify-center group"
                     title="Exit Portfolio"
                 >
                     <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
                 </button>"""
content = content.replace(old_floating, "")

# Add X next to Let's Talk
old_right_nav = """                        <span>Let's Talk</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </button>
                 </div>"""
new_right_nav = """                        <span>Let's Talk</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </button>
                     <button
                         onClick={onClose}
                         className="p-2 ml-2 md:ml-3 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                         title="Close Portfolio"
                     >
                         <X size={20} strokeWidth={3} />
                     </button>
                 </div>"""
content = content.replace(old_right_nav, new_right_nav)

# Remove the red Close Portfolio button from side menu on mobile
old_side_close = """                        {onBackToChat && (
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
                        </button>"""
new_side_close = """                        {onBackToChat && (
                             <button
                                 onClick={onBackToChat}
                                 className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-sm text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg"
                             >
                                 <MessageSquare size={18} className="text-zinc-950" /> Back to AI Agent
                             </button>
                        )}"""
content = content.replace(old_side_close, new_side_close)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)

print("Done")
