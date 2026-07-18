import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. Add `isMessagesOpen` and `adminMessages` state
states_to_add = """  // Sidebar resizing states"""
new_states = """  // Admin Messages state
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [adminMessages, setAdminMessages] = useState<any[]>([]);

  useEffect(() => {
      if (isMessagesOpen && isAdminAuth) {
          const unsubscribe = onSnapshot(query(collection(db, 'messages')), (snapshot) => {
              const msgs = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()})).sort((a:any, b:any) => {
                  const timeA = a.timestamp?.toMillis() || 0;
                  const timeB = b.timestamp?.toMillis() || 0;
                  return timeB - timeA;
              });
              setAdminMessages(msgs);
          });
          return () => unsubscribe();
      }
  }, [isMessagesOpen, isAdminAuth]);

  // Sidebar resizing states"""

if states_to_add in content_lf and "const [isMessagesOpen" not in content_lf:
    content_lf = content_lf.replace(states_to_add, new_states)
    print("Added states.")

# 2. Add 'view_messages' to requestAdminAction and executeAdminAction
old_req_admin = """  const requestAdminAction = (action: 'add' | {type: 'delete', title: string}) => {"""
new_req_admin = """  const requestAdminAction = (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {"""
content_lf = content_lf.replace(old_req_admin, new_req_admin)

old_exec_admin = """  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string}) => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action.type === 'delete') {"""
new_exec_admin = """  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);
      } else if (action.type === 'delete') {"""
content_lf = content_lf.replace(old_exec_admin, new_exec_admin)

# 3. Add Lock Icon to header to trigger messages
old_header = """                <div className="flex items-center gap-4 md:hidden">
                    <BotAvatar />
                    <span className="font-bold text-white text-lg">Jyothi's Portfolio</span>
                </div>
                {/* Desktop Header Spacer or Title */}
                <div className="hidden md:flex items-center gap-6 text-slate-400 text-base">"""

new_header = """                <div className="flex items-center gap-4 md:hidden">
                    <BotAvatar />
                    <span className="font-bold text-white text-lg">Jyothi's Portfolio</span>
                </div>
                {/* Desktop Header Spacer or Title */}
                <div className="hidden md:flex items-center gap-6 text-slate-400 text-base">
                    <button 
                        onClick={() => requestAdminAction('view_messages')}
                        className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-600 hover:text-cyan-400 transition-colors"
                        title="Admin Panel"
                    >
                        <Shield size={16} />
                    </button>"""

content_lf = content_lf.replace(old_header, new_header)

# 4. Add the Admin Messages Modal at the end (before last </div>)
modal_ui = """            {/* Undo UI */}"""
admin_messages_modal = """            {/* Admin Messages Modal */}
            {isMessagesOpen && isAdminAuth && (
                <div className="fixed inset-0 z-[300] bg-zinc-950/90 backdrop-blur-md flex flex-col p-6 animate-fadeIn">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-4xl mx-auto flex flex-col h-full shadow-2xl relative">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center shrink-0">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <Shield className="text-cyan-400" /> Admin Inbox
                            </h2>
                            <button onClick={() => setIsMessagesOpen(false)} className="text-zinc-500 hover:text-white p-2 hover:bg-zinc-800 rounded-lg">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar-dark">
                            {adminMessages.length === 0 ? (
                                <p className="text-zinc-500 text-center mt-10">No messages found.</p>
                            ) : (
                                adminMessages.map((msg) => (
                                    <div key={msg.id} className="bg-zinc-950/50 border border-zinc-800/80 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-lg font-bold text-white">{msg.name}</h4>
                                                <p className="text-sm text-cyan-400 font-mono mt-1">{msg.contact}</p>
                                            </div>
                                            <span className="text-xs text-zinc-500 font-mono bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                                                {msg.timestamp ? new Date(msg.timestamp.toMillis()).toLocaleString() : 'Just now'}
                                            </span>
                                        </div>
                                        <p className="text-zinc-300 whitespace-pre-wrap">{msg.message}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {/* Undo UI */}"""

content_lf = content_lf.replace(modal_ui, admin_messages_modal)


# We also need to fix `adminActionPending` type:
old_admin_state = """  const [adminActionPending, setAdminActionPending] = useState<'add' | {type: 'delete', title: string} | null>(null);"""
new_admin_state = """  const [adminActionPending, setAdminActionPending] = useState<'add' | {type: 'delete', title: string} | 'view_messages' | null>(null);"""
content_lf = content_lf.replace(old_admin_state, new_admin_state)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
