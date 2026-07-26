import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_str = """                <div className="fixed inset-0 w-screen h-screen z-[100] bg-[#0d1117] flex flex-col overflow-hidden animate-fadeIn select-text cursor-auto">"""
new_str = """                <div className="fixed inset-0 w-full h-[100dvh] z-[100] bg-[#0d1117] flex flex-col overflow-hidden animate-fadeIn select-text cursor-auto">"""

content_lf = content_lf.replace(old_str, new_str)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
