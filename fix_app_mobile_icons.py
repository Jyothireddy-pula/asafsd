import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_grid = """        <div className="absolute top-0 left-0 p-2 sm:p-4 md:p-12 grid grid-cols-4 md:flex md:flex-col md:flex-wrap h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-2 sm:gap-4 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10">"""
new_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col md:flex-wrap h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-6 sm:gap-8 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-4 md:mt-0">"""

content_lf = content_lf.replace(old_grid, new_grid)

# Adjust label text sizing again to make sure it's readable and short
old_label = """        <div className={`px-1.5 py-1 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[70px] md:min-w-[140px] tracking-tight text-[9px] sm:text-[10px] md:text-base leading-tight break-words max-w-[80px] md:max-w-none"""
new_label = """        <div className={`px-2 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[90px] md:min-w-[140px] tracking-tight text-[11px] sm:text-xs md:text-base leading-tight break-words max-w-[100px] md:max-w-none"""
content_lf = content_lf.replace(old_label, new_label)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
