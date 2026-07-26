import re

filepath = "./App.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

old_label = """        <div className={`px-2 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-0 w-full max-w-[130px] md:w-auto md:min-w-[140px] tracking-tight text-[11px] sm:text-[12px] md:text-base leading-tight whitespace-nowrap overflow-hidden text-ellipsis"""
new_label = """        <div className={`px-2 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[90px] w-auto max-w-[140px] md:min-w-[140px] tracking-tight text-[11px] sm:text-xs md:text-base leading-tight break-words"""

content = content.replace(old_label, new_label)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)
print("Done")
