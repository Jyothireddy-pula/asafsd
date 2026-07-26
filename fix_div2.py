import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_nav = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 
                 <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/60 p-1 rounded-full border border-zinc-800/80 backdrop-blur-md">"""

new_nav = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 </div>
                 
                 <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/60 p-1 rounded-full border border-zinc-800/80 backdrop-blur-md">"""

content_lf = content_lf.replace(old_nav, new_nav)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
