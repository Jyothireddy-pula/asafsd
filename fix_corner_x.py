import re

filepath = "./components/ModernDashboard.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

# Remove X from sticky header
old_header_x = """                     <button
                         onClick={onClose}
                         className="p-2 ml-2 md:ml-3 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors flex items-center justify-center border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                         title="Close Portfolio"
                     >
                         <X size={20} strokeWidth={3} />
                     </button>
                 </div>"""
new_header_x = """                 </div>"""
content = content.replace(old_header_x, new_header_x)

# Add fixed X at the top right of the wrapper
old_wrapper = """        <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 w-full shadow-lg transition-all duration-300 mb-16">"""
new_wrapper = """        {/* Fixed Corner X Mark */}
        <button
            onClick={onClose}
            className="fixed top-4 right-4 md:top-6 md:right-6 z-[9999] p-3 md:p-4 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all flex items-center justify-center border border-red-500/30 backdrop-blur-md group"
            title="Close Portfolio"
        >
            <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 w-full shadow-lg transition-all duration-300 mb-16 pr-20 md:pr-24">"""
content = content.replace(old_wrapper, new_wrapper)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)
print("Done")
