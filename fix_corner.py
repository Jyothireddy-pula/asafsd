import re

filepath = "./components/ModernDashboard.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

# Remove the ExternalLink close button
old_ext = """                     <button
                         onClick={onClose}
                         className="lg:hidden p-2 text-zinc-400 hover:text-red-400 transition-colors"
                     >
                         <ExternalLink size={20} />
                     </button>"""
content = content.replace(old_ext, "")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)
print("Done")
