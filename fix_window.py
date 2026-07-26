import re

filepath = "./components/Window.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_max = "  const isMaximized = windowState.isMaximized;"
new_max = "  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;\n  const isMaximized = windowState.isMaximized || isMobile;"

if new_max not in content_lf:
    content_lf = content_lf.replace(old_max, new_max)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
