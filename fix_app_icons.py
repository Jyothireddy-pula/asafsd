import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_grid = """        <div className="absolute top-0 left-0 p-4 md:p-12 grid grid-cols-3 sm:grid-cols-4 md:flex md:flex-col md:flex-wrap h-[calc(100vh-80px)] md:h-[calc(100vh-100px)] gap-4 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible">"""

new_grid = """        <div className="absolute top-0 left-0 p-2 sm:p-4 md:p-12 grid grid-cols-4 md:flex md:flex-col md:flex-wrap h-[calc(100vh-60px)] md:h-[calc(100vh-100px)] gap-2 sm:gap-4 md:gap-y-16 md:gap-x-20 select-none content-start items-start justify-items-center w-full md:w-auto overflow-y-auto md:overflow-visible z-10">"""

content_lf = content_lf.replace(old_grid, new_grid)

# Reduce size of custom images inside DesktopIcon
old_custom_img = """className={`w-[60px] h-[60px] md:w-[90px] md:h-[90px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.7)] ${isFeatured ? 'filter brightness-125 scale-110' : ''}`}"""
new_custom_img = """className={`w-10 h-10 sm:w-12 sm:h-12 md:w-[90px] md:h-[90px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.7)] ${isFeatured ? 'filter brightness-125 scale-110' : ''}`}"""

content_lf = content_lf.replace(old_custom_img, new_custom_img)

# Bot size
old_bot = """<Bot className="text-white drop-shadow-md bg-blue-600/80 p-2 rounded-lg w-12 h-12 md:w-16 md:h-16" />"""
new_bot = """<Bot className="text-white drop-shadow-md bg-blue-600/80 p-2 rounded-lg w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16" />"""
content_lf = content_lf.replace(old_bot, new_bot)

# Brain size
old_brain = """<Brain className="text-white drop-shadow-md bg-violet-600/80 p-2 rounded-lg w-12 h-12 md:w-16 md:h-16" />"""
new_brain = """<Brain className="text-white drop-shadow-md bg-violet-600/80 p-2 rounded-lg w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16" />"""
content_lf = content_lf.replace(old_brain, new_brain)

# Resume size
old_resume = """<div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center"><ResumeIcon size={70} /></div>"""
new_resume = """<div className="w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20 flex items-center justify-center"><ResumeIcon size={40} className="md:w-[70px] md:h-[70px]" /></div>"""
content_lf = content_lf.replace(old_resume, new_resume)

# Label text sizing
old_label = """        <div className={`px-5 py-2 rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[140px] tracking-tight"""
new_label = """        <div className={`px-1.5 py-1 md:px-5 md:py-2 rounded-lg md:rounded-xl border-2 transition-all duration-300 shadow-2xl text-center font-black min-w-[70px] md:min-w-[140px] tracking-tight text-[9px] sm:text-[10px] md:text-base leading-tight break-words max-w-[80px] md:max-w-none"""
content_lf = content_lf.replace(old_label, new_label)

old_icon_container = """    <div className={`relative p-4 rounded-3xl transition-all duration-500 flex items-center justify-center
        ${isFeatured ? 'featured-app-pulse bg-cyan-900/10' : ''}`}>"""
new_icon_container = """    <div className={`relative p-2 md:p-4 rounded-2xl md:rounded-3xl transition-all duration-500 flex items-center justify-center
        ${isFeatured ? 'featured-app-pulse bg-cyan-900/10' : ''}`}>"""
content_lf = content_lf.replace(old_icon_container, new_icon_container)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
