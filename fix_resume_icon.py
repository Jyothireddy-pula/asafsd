import re

filepath = "./App.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

old_icon_def = """const ResumeIcon = ({ size = 48 }: { size?: number }) => (
    <div className="relative drop-shadow-2xl transition-transform" style={{ width: size, height: size * 1.2 }}>"""
new_icon_def = """const ResumeIcon = ({ className = "w-10 h-12" }: { className?: string; size?: number }) => (
    <div className={`relative drop-shadow-2xl transition-transform ${className}`}>"""

content = content.replace(old_icon_def, new_icon_def)

old_desktop_prop = """icon={<div className="w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20 flex items-center justify-center"><ResumeIcon size={40} className="md:w-[70px] md:h-[70px]" /></div>}"""
new_desktop_prop = """icon={<div className="w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20 flex items-center justify-center"><ResumeIcon className="w-10 h-12 md:w-16 md:h-20" /></div>}"""

content = content.replace(old_desktop_prop, new_desktop_prop)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)
print("Done")
