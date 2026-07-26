import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_contact = """const ContactSection = ({ onOpenResume }: { onOpenResume: () => void }) => (
    <div className="w-full animate-fadeIn mt-12 select-none">
        <div className="text-center mb-16">
            <span className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-[0.3em] font-medium block mb-4">// GET IN TOUCH</span>
            <h2 className="text-6xl sm:text-7xl md:text-[8rem] xl:text-[9rem] font-black uppercase tracking-tighter text-white leading-none">
                let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">talk.</span>
            </h2>
            <p className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-4xl font-light mx-auto mt-6">
                have a project in mind, a role to fill, or just want to discuss deep systems scaling? drop me a message.
            </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="flex-1 flex flex-col gap-8">
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Mail size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-xl font-medium truncate select-all">{RESUME_DATA.email}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Phone size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-xl font-medium select-all">{RESUME_DATA.phone}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-xl font-medium">{RESUME_DATA.location}</div>
                    </div>
                </div>
                
                <div className="flex gap-6 mt-6">
                    <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-xl font-medium">
                        <Github size={28} className="text-cyan-400" /> GitHub
                    </a>
                    <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-xl font-medium">
                        <Linkedin size={28} className="text-cyan-400" /> LinkedIn
                    </a>
                </div>
                <button
                    onClick={(e) => { e.preventDefault(); onOpenResume(); }}
                    className="w-full bg-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-950/80 rounded-2xl p-6 text-center font-bold text-cyan-400 hover:text-white text-xl shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300"
                >
                    View Resume
                </button>
            </div>

            {/* Contact Form (Visual Only) */}
            <div className="flex-[1.5] bg-[#0d1117] border border-slate-800 rounded-2xl p-12 relative overflow-hidden tech-grid shadow-2xl">
                 <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>
                 <div className="grid grid-cols-2 gap-8 mb-8 relative z-10">
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Name</label>
                         <input type="text" placeholder="your name" className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Email</label>
                         <input type="email" placeholder="you@email.com" className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                 </div>
                 <div className="mb-10 relative z-10">
                     <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Message</label>
                     <textarea rows={6} placeholder="hey, i'd like to discuss a project..." className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 resize-none"></textarea>
                 </div>
                 <button className="relative overflow-hidden group bg-cyan-400 text-zinc-950 font-black px-10 py-5 rounded-xl flex items-center gap-3 hover:bg-cyan-300 transition-all duration-300 text-lg shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] border border-cyan-300 z-10">
                     send message <Send size={20} />
                 </button>
            </div>
        </div>
    </div>
);"""

new_contact = """const ContactSection = ({ onOpenResume }: { onOpenResume: () => void }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleWhatsApp = () => {
        const text = `Hi Jyothi, my name is ${name}. ${message}`;
        window.open(`https://wa.me/${RESUME_DATA.phone}?text=${encodeURIComponent(text)}`, '_blank');
    };

    const handleEmail = () => {
        const subject = `Portfolio Contact from ${name}`;
        const body = `Name: ${name}\\nEmail: ${email}\\n\\nMessage:\\n${message}`;
        window.location.href = `mailto:${RESUME_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
    <div className="w-full animate-fadeIn mt-12 select-none">
        <div className="text-center mb-16">
            <span className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-[0.3em] font-medium block mb-4">// GET IN TOUCH</span>
            <h2 className="text-6xl sm:text-7xl md:text-[8rem] xl:text-[9rem] font-black uppercase tracking-tighter text-white leading-none">
                let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">talk.</span>
            </h2>
            <p className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-4xl font-light mx-auto mt-6">
                have a project in mind, a role to fill, or just want to discuss deep systems scaling? drop me a message.
            </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="flex-1 flex flex-col gap-8">
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-6 md:p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Mail size={24} className="md:w-8 md:h-8" />
                    </div>
                    <div className="overflow-hidden">
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-lg md:text-xl font-medium truncate select-all">{RESUME_DATA.email}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-6 md:p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Phone size={24} className="md:w-8 md:h-8" />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-lg md:text-xl font-medium select-all">{RESUME_DATA.phone}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-6 md:p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <MapPin size={24} className="md:w-8 md:h-8" />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-lg md:text-xl font-medium">{RESUME_DATA.location}</div>
                    </div>
                </div>
                
                <div className="flex gap-4 md:gap-6 mt-6">
                    <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-center justify-center gap-2 md:gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-base md:text-xl font-medium">
                        <Github size={24} className="text-cyan-400 md:w-7 md:h-7" /> GitHub
                    </a>
                    <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-center justify-center gap-2 md:gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-base md:text-xl font-medium">
                        <Linkedin size={24} className="text-cyan-400 md:w-7 md:h-7" /> LinkedIn
                    </a>
                </div>
                <button
                    onClick={(e) => { e.preventDefault(); onOpenResume(); }}
                    className="w-full bg-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-950/80 rounded-xl md:rounded-2xl p-4 md:p-6 text-center font-bold text-cyan-400 hover:text-white text-lg md:text-xl shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300"
                >
                    View Resume
                </button>
            </div>

            {/* Contact Form */}
            <div className="flex-[1.5] bg-[#0d1117] border border-slate-800 rounded-2xl p-6 md:p-12 relative overflow-hidden tech-grid shadow-2xl">
                 <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8 relative z-10">
                     <div>
                         <label className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider mb-2 md:mb-3 block">Name</label>
                         <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="your name" className="w-full bg-[#111827]/80 border border-slate-800 rounded-lg md:rounded-xl px-4 py-3 md:px-6 md:py-5 text-base md:text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                     <div>
                         <label className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider mb-2 md:mb-3 block">Email</label>
                         <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-[#111827]/80 border border-slate-800 rounded-lg md:rounded-xl px-4 py-3 md:px-6 md:py-5 text-base md:text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                 </div>
                 <div className="mb-6 md:mb-10 relative z-10">
                     <label className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider mb-2 md:mb-3 block">Message</label>
                     <textarea rows={6} value={message} onChange={e => setMessage(e.target.value)} placeholder="hey, i'd like to discuss a project..." className="w-full bg-[#111827]/80 border border-slate-800 rounded-lg md:rounded-xl px-4 py-3 md:px-6 md:py-5 text-base md:text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 resize-none"></textarea>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                     <button onClick={handleWhatsApp} className="flex-1 relative overflow-hidden group bg-[#25D366] text-white font-black px-6 py-4 md:px-8 md:py-5 rounded-xl flex items-center justify-center gap-3 hover:bg-[#128C7E] transition-all duration-300 text-base md:text-lg shadow-[0_0_25px_rgba(37,211,102,0.3)] hover:shadow-[0_0_35px_rgba(37,211,102,0.5)] border border-[#25D366]">
                         WhatsApp <Send size={20} />
                     </button>
                     <button onClick={handleEmail} className="flex-1 relative overflow-hidden group bg-cyan-400 text-zinc-950 font-black px-6 py-4 md:px-8 md:py-5 rounded-xl flex items-center justify-center gap-3 hover:bg-cyan-300 transition-all duration-300 text-base md:text-lg shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] border border-cyan-300">
                         Email <Mail size={20} />
                     </button>
                 </div>
            </div>
        </div>
    </div>
    );
};"""

content_lf = content_lf.replace(old_contact, new_contact)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
