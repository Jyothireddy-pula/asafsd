import re

filepath = "./App.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content = content.replace("\r\n", "\n")

old_grid = """        {/* Responsive Flex Layout for Icons to prevent overlapping on zoom */}
        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-2 md:flex md:flex-row md:flex-wrap h-[calc(100vh-60px)] md:h-auto gap-4 sm:gap-6 md:gap-12 md:gap-x-16 select-none content-start items-start justify-items-center w-full md:w-full overflow-y-auto md:overflow-visible z-10 mt-2 md:mt-0">"""
new_grid = """        {/* Responsive Flex Layout for Icons to prevent overlapping on zoom */}
        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-2 md:flex md:flex-row h-[calc(100vh-60px)] md:h-auto gap-4 sm:gap-6 md:gap-12 md:gap-x-16 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10 mt-2 md:mt-0">"""

content = content.replace(old_grid, new_grid)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content.replace("\n", "\r\n"))
    else:
        f.write(content)
print("Done")
