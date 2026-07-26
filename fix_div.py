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
                 </div>"""

new_nav = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>"""

content_lf = content_lf.replace(old_nav, new_nav)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
