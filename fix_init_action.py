import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_code = """  // Handle Initial Action
  useEffect(() => {
    if (initialAction) {
        if (initialAction === 'full-portfolio') {
            setViewMode('full-portfolio');
        } else {
            setViewMode('chat');
            handleAction(initialAction);
        }
    }
  }, [initialAction]);"""

new_code = """  // Handle Initial Action
  useEffect(() => {
    if (initialAction) {
        if (initialAction === 'full-portfolio') {
            setViewMode('full-portfolio');
        } else if (initialAction !== 'chat') {
            setViewMode('chat');
            handleAction(initialAction);
        } else {
            setViewMode('chat');
        }
    }
  }, [initialAction]);"""

content_lf = content_lf.replace(old_code, new_code)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
