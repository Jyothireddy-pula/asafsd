import re

filepath = "./components/Explorer.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

content_lf = content_lf.replace(
    """<div className="w-48 bg-gradient-to-b from-[#7CA0DA] to-[#5D80B9] text-white p-4 flex flex-col gap-4">""",
    """<div className="hidden sm:flex w-48 bg-gradient-to-b from-[#7CA0DA] to-[#5D80B9] text-white p-4 flex-col gap-4 shrink-0">"""
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
