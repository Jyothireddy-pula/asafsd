import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_text = "Please enter the password to {adminActionPending === 'add' ? 'add a new project' : 'delete this project'}."
new_text = "Please enter the password to {adminActionPending === 'add' ? 'add a new project' : adminActionPending === 'view_messages' ? 'view messages' : 'delete this project'}."

content_lf = content_lf.replace(old_text, new_text)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
