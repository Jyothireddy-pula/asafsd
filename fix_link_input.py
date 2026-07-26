import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

content_lf = content_lf.replace(
    """w-[450px] overflow-hidden transform transition-all""",
    """w-full max-w-[450px] mx-4 overflow-hidden transform transition-all"""
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
