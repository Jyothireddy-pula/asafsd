import os

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_func_start = """  const handleShortcutClick = (action: string) => {
        if (viewMode === 'full-portfolio') {"""

new_func_start = """  const handleShortcutClick = (action: string) => {
    if (action === 'full-portfolio') {
        setViewMode('full-portfolio');
        return;
    }
    
    if (viewMode === 'full-portfolio') {"""

if old_func_start in content_lf:
    content_lf = content_lf.replace(old_func_start, new_func_start)
    print("Function updated successfully.")
else:
    # Let's try more flexible matching
    import re
    old_func_regex = r"const handleShortcutClick = \(action: string\) => \{\s*if \(viewMode === 'full-portfolio'\) \{"
    new_func = "const handleShortcutClick = (action: string) => {\n    if (action === 'full-portfolio') {\n        setViewMode('full-portfolio');\n        return;\n    }\n\n    if (viewMode === 'full-portfolio') {"
    content_lf = re.sub(old_func_regex, new_func, content_lf)
    print("Used regex replace.")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)
