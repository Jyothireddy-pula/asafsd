import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_contact_view_regex = r"const ChatContactView = \(\{ onOpenResume \}: \{ onOpenResume: \(\) => void \}\) => \([\s\S]*?className=\"bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg\">"

new_contact_view = """const ChatContactView = ({ onOpenResume }: { onOpenResume: () => void }) => {
    const [isSending, setIsSending] = useState(false);
    const [sendSuccess, setSendSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', contact: '', message: '' });

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);
        try {
            await setDoc(doc(db, 'messages', Date.now().toString()), {
                ...formData,
                timestamp: serverTimestamp()
            });
            setSendSuccess(true);
            setFormData({ name: '', contact: '', message: '' });
            setTimeout(() => setSendSuccess(false), 5000);
        } catch (error) {
            console.error("Error sending message", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setIsSending(false);
        }
    };

    return (
    <div className="flex flex-col gap-6 w-full max-w-2xl animate-fadeIn">
        <div className="bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg">"""

content_lf = re.sub(old_contact_view_regex, new_contact_view, content_lf)

# Close the new return and function block properly. Let's see the end of ChatContactView.
# Wait, I need to find the end of ChatContactView to close the function block properly since I changed `=> (` to `=> { ... return (`.
old_end = """        </div>
    </div>
);"""
new_end = """        </div>

        {/* Send Message Form */}
        <div className="bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Send a Message</h3>
            {sendSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                    <CheckCircle size={20} />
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

if old_end in content_lf:
    content_lf = content_lf.replace(old_end, new_end)
    print("Replaced end successfully")
else:
    print("Could not find the end block.")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
