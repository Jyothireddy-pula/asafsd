import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# Replace first Add Project Card (around 1490)
old_card_1 = """                    {/* Add Project Card - Moved to End */}
                    <div 
                        onClick={onOpenAddProject}
                        className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 hover:bg-[#1e293b] transition-all cursor-pointer min-h-[350px] group"
                    >
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-cyan-600 transition-colors">
                            <PlusCircle size={32} />
                        </div>
                        <h3 className="font-bold text-xl">Add New Project</h3>
                        <p className="text-sm mt-2 text-slate-500">Showcase your latest work</p>
                    </div>"""

new_card_1 = """                    {/* Add Project hidden button */}
                    <div 
                        onClick={onOpenAddProject}
                        className="opacity-5 hover:opacity-100 flex flex-col items-center justify-center text-slate-700 transition-all cursor-pointer min-h-[50px]"
                    >
                        <span className="text-[10px]">⊕</span>
                    </div>"""

content_lf = content_lf.replace(old_card_1, new_card_1)

# Replace second Add Project Card (around 2610)
old_card_2 = """                                                            {/* Add Project Card */}
                                                            <div 
                                                                onClick={() => { if (checkAdminAuth()) setIsAddProjectOpen(true); }}
                                                                className="bg-zinc-950/40 border-2 border-dashed border-zinc-800/80 hover:border-cyan-500/35 hover:bg-zinc-950/70 hover:shadow-[0_12px_40px_rgba(6,182,212,0.08)] rounded-2xl flex flex-col items-center justify-center text-zinc-400 hover:text-white transition-all duration-300 cursor-pointer min-h-[350px] group"
                                                            >
                                                                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/35 group-hover:text-cyan-400 transition-all duration-300">
                                                                    <Plus size={24} />
                                                                </div>
                                                                <h3 className="font-bold text-lg font-mono tracking-wide">Add New Project</h3>
                                                                <p className="text-xs mt-1 text-zinc-500 font-mono">Showcase your latest work</p>
                                                            </div>"""

new_card_2 = """                                                            {/* Add Project hidden button */}
                                                            <div 
                                                                onClick={() => { if (checkAdminAuth()) setIsAddProjectOpen(true); }}
                                                                className="opacity-5 hover:opacity-100 flex flex-col items-center justify-center text-zinc-700 transition-all duration-300 cursor-pointer min-h-[50px]"
                                                            >
                                                                <span className="text-[10px]">⊕</span>
                                                            </div>"""

content_lf = content_lf.replace(old_card_2, new_card_2)

# Insert Undo UI right before `{isAddProjectOpen && (`
undo_ui = """            {/* Undo UI */}
            {(lastDeletedProject || lastAddedProject) && (
                <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2">
                    {lastDeletedProject && (
                        <div className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5">
                            <span className="text-sm">Project deleted</span>
                            <button onClick={handleUndoDelete} className="text-cyan-400 hover:text-cyan-300 text-sm font-bold uppercase tracking-wider">Undo</button>
                            <button onClick={() => setLastDeletedProject(null)} className="text-zinc-500 hover:text-zinc-300 ml-2">✕</button>
                        </div>
                    )}
                    {lastAddedProject && (
                        <div className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5">
                            <span className="text-sm">Project added</span>
                            <button onClick={handleUndoAdd} className="text-cyan-400 hover:text-cyan-300 text-sm font-bold uppercase tracking-wider">Undo</button>
                            <button onClick={() => setLastAddedProject(null)} className="text-zinc-500 hover:text-zinc-300 ml-2">✕</button>
                        </div>
                    )}
                </div>
            )}
            
"""
content_lf = content_lf.replace("{/* Modal rendered here so it works globally */}", undo_ui + "{/* Modal rendered here so it works globally */}")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
