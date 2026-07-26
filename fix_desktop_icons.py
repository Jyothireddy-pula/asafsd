import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

content_lf = content_lf.replace(
    """<div className="absolute top-0 left-0 p-6 md:p-12 flex flex-col flex-wrap h-[calc(100vh-80px)] gap-y-16 gap-x-20 select-none content-start overflow-visible">""",
    """<div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-3 sm:grid-cols-4 md:flex md:flex-col md:flex-wrap h-[calc(100vh-80px)] md:h-[calc(100vh-100px)] gap-4 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible">"""
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
