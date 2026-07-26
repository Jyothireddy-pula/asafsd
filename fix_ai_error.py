import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_ai = """      try {
        if (!process.env.API_KEY) throw new Error("API Key missing");
        
        if (!chatSessionRef.current) {
            addLog("MODEL_CORE: INITIALIZING_SESSION");
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });"""

new_ai = """      try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
            setTimeout(() => {
                setIsTyping(false);
                setMessages(prev => [...prev, { role: 'model', type: 'text', text: "I'm currently running in offline mode. Please add your VITE_GEMINI_API_KEY to the environment variables to chat with me!" }]);
            }, 1000);
            return;
        }
        
        if (!chatSessionRef.current) {
            addLog("MODEL_CORE: INITIALIZING_SESSION");
            const ai = new GoogleGenAI({ apiKey: apiKey });"""

content_lf = content_lf.replace(old_ai, new_ai)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
