import re

filepath_dash = "./components/ModernDashboard.tsx"

with open(filepath_dash, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

# 1. Add overflow-x-hidden to FullPortfolioView
content = content.replace(
    """<div id="full-portfolio-view" className="flex flex-col w-full relative animate-fadeIn">""",
    """<div id="full-portfolio-view" className="flex flex-col w-full relative animate-fadeIn overflow-x-hidden">"""
)
content = content.replace(
    """<div className="flex-1 overflow-y-auto custom-scrollbar-dark bg-[#0d1117]">""",
    """<div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar-dark bg-[#0d1117]">"""
)

# 2. Add Cancel "X" button to Jyothi Reddy PORTFOLIO
old_header = """                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 </div>"""

new_header = """                     <div className="flex flex-col">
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
content = content.replace(old_header, new_header)

# 3. Change AI error message
old_ai_err = """        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
            setTimeout(() => {
                setIsTyping(false);
                setMessages(prev => [...prev, { role: 'model', type: 'text', text: "I'm currently running in offline mode. Please add your VITE_GEMINI_API_KEY to the environment variables to chat with me!" }]);
            }, 1000);
            return;
        }"""
new_ai_err = """        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
            setTimeout(() => {
                setIsTyping(false);
                setMessages(prev => [...prev, { role: 'model', type: 'text', text: "I'm currently unable to process custom questions. Please use the shortcut buttons below!" }]);
            }, 1000);
            return;
        }"""
content = content.replace(old_ai_err, new_ai_err)

# 4. Hide original 'Tap for menu' logic if it exists (already removed mostly, but let's be sure)
# Not needed, we checked it's gone.

with open(filepath_dash, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)


filepath_app = "./App.tsx"
with open(filepath_app, "r", encoding="utf-8") as f:
    content_app = f.read()

is_crlf_app = "\r\n" in content_app
content_app = content_app.replace("\r\n", "\n")

# 5. Fix App.tsx grid layout for icons (Not floating in air)
old_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col md:flex-wrap h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-6 sm:gap-8 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-4 md:mt-0">"""
new_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 flex flex-row flex-wrap md:flex-col h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-4 sm:gap-6 md:gap-y-12 md:gap-x-20 select-none content-start items-start justify-start w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-2 md:mt-0">"""
content_app = content_app.replace(old_grid, new_grid)

# Adjust label classes for better fit
old_label = """        <div className={`px-2 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[90px] md:min-w-[140px] tracking-tight text-[11px] sm:text-xs md:text-base leading-tight break-words max-w-[100px] md:max-w-none"""
new_label = """        <div className={`px-1 py-1 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-0 w-24 sm:w-28 md:w-auto md:min-w-[140px] tracking-tight text-[10px] sm:text-[11px] md:text-base leading-tight break-words"""
content_app = content_app.replace(old_label, new_label)

with open(filepath_app, "w", encoding="utf-8") as f:
    if is_crlf_app:
        f.write(content_app.replace("\n", "\r\n"))
    else:
        f.write(content_app)

print("Done")
