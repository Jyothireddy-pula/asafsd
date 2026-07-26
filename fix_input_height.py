import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

state_to_add = "  const [isMobileWindow, setIsMobileWindow] = useState(typeof window !== 'undefined' && window.innerWidth < 768);\n"
if state_to_add not in content_lf:
    content_lf = content_lf.replace(
        "  const [chatPanelHeight, setChatPanelHeight] = useState(240);",
        "  const [chatPanelHeight, setChatPanelHeight] = useState(240);\n" + state_to_add
    )
    
    effect_to_add = """  useEffect(() => {
    const handleResize = () => setIsMobileWindow(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);"""
  
    content_lf = content_lf.replace(
        "  useEffect(() => {",
        effect_to_add + "\n  useEffect(() => {",
        1
    )

old_style = """            {/* Input Area */}
            <div 
                style={{ height: `${chatPanelHeight}px` }}
                className="p-6 bg-[#09090b] border-t border-slate-900 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.8)] relative z-10 flex flex-col justify-center overflow-hidden"
            >"""

new_style = """            {/* Input Area */}
            <div 
                style={{ height: isMobileWindow ? 'auto' : `${chatPanelHeight}px` }}
                className="p-4 md:p-6 bg-[#09090b] border-t border-slate-900 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.8)] relative z-10 flex flex-col justify-center overflow-visible md:overflow-hidden pb-8 md:pb-6"
            >"""

content_lf = content_lf.replace(old_style, new_style)

# Also hide the resizer on mobile
old_resizer = """            {/* Draggable Height Resizer for Chat Bottom Panel */}
            <div """
new_resizer = """            {/* Draggable Height Resizer for Chat Bottom Panel */}
            <div 
                className="hidden md:block w-full h-1.5 bg-zinc-950 border-t border-b border-zinc-900 hover:bg-cyan-500/80 active:bg-cyan-400 transition-colors z-20 select-none relative group cursor-row-resize shrink-0"
                onMouseDown={(e) => {
                    e.preventDefault();
                    isResizingChatRef.current = true;
                    document.body.classList.add('cursor-row-resize', 'select-none');
                }}
            >
                {/* Sleek slide bar handle pill */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1 rounded-full bg-zinc-800 group-hover:bg-cyan-300 group-active:bg-white transition-colors"></div>
            </div>"""

content_lf = re.sub(r"\{\/\* Draggable Height Resizer for Chat Bottom Panel \*\/\}\s*<div \s*className=\"w-full h-1\.5[^>]+>.*?<\/div>\s*<\/div>", new_resizer, content_lf, flags=re.DOTALL)


with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
