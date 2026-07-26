import re

filepath = "./App.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

if "Bot" not in content_lf:
    content_lf = content_lf.replace("Brain } from 'lucide-react';", "Brain, Bot } from 'lucide-react';")

old_icons = """          <DesktopIcon 
            label="My Portfolio" 
            isFeatured
            customImage="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png"
            onClick={() => openWindow('portfolio')}
          />
          <DesktopIcon 
            label="Analyze CV" """

new_icons = """          <DesktopIcon 
            label="My Portfolio" 
            isFeatured
            customImage="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png"
            onClick={() => openWindow('portfolio', { initialAction: 'full-portfolio' })}
          />
          <DesktopIcon 
            label="AI Chatbot" 
            isFeatured
            icon={<Bot className="text-white drop-shadow-md bg-blue-600/80 p-2 rounded-lg" size={64} />}
            onClick={() => openWindow('portfolio', { initialAction: 'chat' })}
          />
          <DesktopIcon 
            label="Analyze CV" """

content_lf = content_lf.replace(old_icons, new_icons)

# also change the start menu Portfolio item
content_lf = content_lf.replace(
    """<StartMenuItem icon={<Monitor size={16} />} label="Portfolio" onClick={() => { openWindow('portfolio'); setIsStartOpen(false); }} bold />""",
    """<StartMenuItem icon={<Monitor size={16} />} label="Portfolio" onClick={() => { openWindow('portfolio', { initialAction: 'full-portfolio' }); setIsStartOpen(false); }} bold />"""
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
