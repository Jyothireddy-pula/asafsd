import re

filepath = "./components/Window.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_mobile = """  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isMaximized = windowState.isMaximized || isMobile;"""

new_mobile = """  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMaximized = windowState.isMaximized || isMobile;"""

content_lf = content_lf.replace(old_mobile, new_mobile)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
