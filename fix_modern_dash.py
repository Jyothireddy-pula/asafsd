import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# Remove the tap for menu text block
tap_for_menu = """                    {/* Animated Helper text for mobile users */}
                    {!isMobileMenuOpen && (
                        <div className="absolute left-10 top-10 flex items-center gap-2 animate-bounce">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 transform -rotate-45 -scale-x-100">
                                <path d="M5 12h14"></path>
                                <path d="m12 5 7 7-7 7"></path>
                            </svg>
                            <span className="text-xs font-bold text-cyan-400 bg-zinc-900/80 px-2 py-1 rounded-md border border-cyan-500/30 whitespace-nowrap">Tap for Menu!</span>
                        </div>
                    )}"""

content_lf = content_lf.replace(tap_for_menu, "")

# Add quick actions for mobile above the input field
quick_actions_mobile = """            {/* Input Area */}
            <div 
                style={{ height: isMobileWindow ? 'auto' : `${chatPanelHeight}px` }}
                className="p-4 md:p-6 bg-[#09090b] border-t border-slate-900 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.8)] relative z-10 flex flex-col justify-center overflow-visible md:overflow-hidden pb-8 md:pb-6"
            >
                {/* Mobile Quick Actions Grid */}
                <div className="md:hidden grid grid-cols-2 gap-2 mb-3 px-1">
                    <button onClick={() => setViewMode('full-portfolio')} className="py-2 px-3 text-xs font-bold bg-cyan-900/40 text-cyan-400 border border-cyan-500/30 rounded-lg whitespace-nowrap text-center">My Portfolio</button>
                    <button onClick={() => handleAction('projects')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Projects</button>
                    <button onClick={() => handleAction('experience')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Experience</button>
                    <button onClick={() => handleAction('skills')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Skills & Stats</button>
                    <button onClick={() => handleAction('education')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Education</button>
                    <button onClick={() => handleAction('certifications')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Certifications</button>
                </div>"""

content_lf = content_lf.replace("""            {/* Input Area */}
            <div 
                style={{ height: isMobileWindow ? 'auto' : `${chatPanelHeight}px` }}
                className="p-4 md:p-6 bg-[#09090b] border-t border-slate-900 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.8)] relative z-10 flex flex-col justify-center overflow-visible md:overflow-hidden pb-8 md:pb-6"
            >""", quick_actions_mobile)

# Hide original Suggestion Chips Slider on mobile
content_lf = content_lf.replace("""                {/* Scrollable Suggestion Chips Slider Row with Navigation */}
                <div className="relative flex items-center mb-4 group/slider">""", """                {/* Scrollable Suggestion Chips Slider Row with Navigation */}
                <div className="hidden md:flex relative items-center mb-4 group/slider">""")

# Remove the text "Ask about skills, education, projects... or type '/' for commands" on mobile and just use "Ask AI Agent..."
content_lf = content_lf.replace("""placeholder="Ask about skills, education, projects... or type '/' for commands" """, """placeholder={isMobileWindow ? "Ask AI Agent..." : "Ask about skills, education, projects... or type '/' for commands"} """)

# Make "Voice Input" icon smaller on mobile
# Find voice input button
old_voice_btn = """<button 
                                onClick={handleVoiceInput}
                                disabled={!speechSynthesisSupported || isListening}
                                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold transition-all
                                    ${isListening 
                                        ? 'bg-red-500/20 text-red-500 border border-red-500/50' 
                                        : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-700 border border-zinc-700/50'
                                    }`}
                                title={!speechSynthesisSupported ? "Voice input not supported in this browser" : "Voice Input"}
                            >"""

new_voice_btn = """<button 
                                onClick={handleVoiceInput}
                                disabled={!speechSynthesisSupported || isListening}
                                className={`flex items-center justify-center gap-2 px-3 md:px-4 py-3 md:py-3 rounded-xl font-bold transition-all h-[52px]
                                    ${isListening 
                                        ? 'bg-red-500/20 text-red-500 border border-red-500/50' 
                                        : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-700 border border-zinc-700/50'
                                    }`}
                                title={!speechSynthesisSupported ? "Voice input not supported in this browser" : "Voice Input"}
                            >"""
content_lf = content_lf.replace(old_voice_btn, new_voice_btn)

old_voice_icon = """                                {isListening ? (
                                    <>
                                        <MicOff size={20} className="animate-pulse" />
                                        <span>Listening...</span>
                                    </>
                                ) : (
                                    <>
                                        <Mic size={20} />
                                        <span>Voice Input</span>
                                    </>
                                )}"""
                                
new_voice_icon = """                                {isListening ? (
                                    <>
                                        <MicOff size={18} className="animate-pulse md:w-5 md:h-5" />
                                        <span className="hidden md:inline">Listening...</span>
                                    </>
                                ) : (
                                    <>
                                        <Mic size={18} className="md:w-5 md:h-5" />
                                        <span className="hidden md:inline">Voice Input</span>
                                    </>
                                )}"""
content_lf = content_lf.replace(old_voice_icon, new_voice_icon)

# Hide footer copyright text on mobile or make it very small
old_footer = """                <div className="absolute bottom-2 left-0 w-full text-center text-xs font-mono text-zinc-600 select-none">
                    © 2026 Jyothi Reddy • Portfolio Assistant 
                </div>"""
new_footer = """                <div className="absolute bottom-1 md:bottom-2 left-0 w-full text-center text-[10px] md:text-xs font-mono text-zinc-600 select-none">
                    © 2026 Jyothi Reddy • Portfolio Assistant 
                </div>"""
content_lf = content_lf.replace(old_footer, new_footer)


with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
