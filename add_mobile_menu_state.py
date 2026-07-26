import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

state_to_add = "  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);\n"

if state_to_add not in content_lf:
    content_lf = content_lf.replace(
        "  const [sidebarWidth, setSidebarWidth] = useState(300);",
        "  const [sidebarWidth, setSidebarWidth] = useState(300);\n" + state_to_add
    )

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
