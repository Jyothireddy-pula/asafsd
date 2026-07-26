import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_ph = """                            placeholder={isRecording ? "Listening active... Speak now." : "Ask about skills, education, projects... or type '/' for commands"} """
new_ph = """                            placeholder={isRecording ? "Listening active... Speak now." : isMobileWindow ? "Ask AI Agent..." : "Ask about skills, education, projects... or type '/' for commands"} """

content_lf = content_lf.replace(old_ph, new_ph)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
