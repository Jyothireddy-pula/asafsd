import os

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

new_end = """        </div>

        {/* Send Message Form */}
        <div className="bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Send a Message</h3>
            {sendSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                    <Check size={20} />
                    <span>Message sent successfully! I will get back to you soon.</span>
                </div>
            ) : (
                <form onSubmit={handleSendMessage} className="space-y-4 flex flex-col">
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600"
                    />
                    <input 
                        type="text" 
                        placeholder="Your Email or WhatsApp Number" 
                        required
                        value={formData.contact}
                        onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600"
                    />
                    <textarea 
                        placeholder="Your Message..." 
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600 resize-none custom-scrollbar-dark"
                    />
                    <button 
                        type="submit" 
                        disabled={isSending}
                        className="w-full bg-cyan-500 text-zinc-950 font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        {isSending ? "Sending..." : "Send Message"} <Mail size={18} />
                    </button>
                </form>
            )}
        </div>
    </div>
);}"""

old_end = """        </div>
    </div>
);"""

parts = content_lf.split(new_end)
print(f"Found {len(parts) - 1} occurrences.")

if len(parts) > 1:
    # First part remains as is, we keep new_end for the first occurrence
    reconstructed = parts[0] + new_end
    
    for i in range(1, len(parts) - 1):
        reconstructed += parts[i] + old_end
        
    reconstructed += parts[-1]
    
    with open(filepath, "w", encoding="utf-8") as f:
        if is_crlf:
            f.write(reconstructed.replace("\n", "\r\n"))
        else:
            f.write(reconstructed)
            
    print("Fixed!")
