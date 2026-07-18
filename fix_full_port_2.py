import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# Replace both occurrences of FullPortfolioView usage
# We can just look for onDeleteProject={handleDeleteProject} and add the customProjectTitles prop right after it

content_lf = re.sub(
    r"onDeleteProject=\{handleDeleteProject\}\s*onSelectProject=",
    r"onDeleteProject={handleDeleteProject}\n                            customProjectTitles={customProjects.map(p => p.title)}\n                            onSelectProject=",
    content_lf
)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
