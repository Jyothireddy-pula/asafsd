import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

content_lf = content_lf.replace(
    """<Bot className="text-white drop-shadow-md bg-blue-600/80 p-2 rounded-lg" size={64} />""",
    """<Bot className="text-white drop-shadow-md bg-blue-600/80 p-2 rounded-lg w-12 h-12 md:w-16 md:h-16" />"""
)

content_lf = content_lf.replace(
    """<Brain className="text-white drop-shadow-md bg-violet-600/80 p-2 rounded-lg" size={64} />""",
    """<Brain className="text-white drop-shadow-md bg-violet-600/80 p-2 rounded-lg w-12 h-12 md:w-16 md:h-16" />"""
)

content_lf = content_lf.replace(
    """<ResumeIcon size={80} />""",
    """<div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center"><ResumeIcon size={70} /></div>"""
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
