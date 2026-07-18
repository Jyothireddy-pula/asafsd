import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# Replace checkAdminAuth
old_check_admin = """  const checkAdminAuth = () => {
      if (isAdminAuth) return true;
      const pass = prompt("Enter admin password to perform this action:");
      if (pass === "Michael@vit09") {
          setIsAdminAuth(true);
          return true;
      } else {
          if (pass !== null) alert("Incorrect password");
          return false;
      }
  };"""

new_check_admin = """  const [adminActionPending, setAdminActionPending] = useState<'add' | {type: 'delete', title: string} | null>(null);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminPasswordError, setAdminPasswordError] = useState(false);

  const requestAdminAction = (action: 'add' | {type: 'delete', title: string}) => {
      if (isAdminAuth) {
          executeAdminAction(action);
      } else {
          setAdminActionPending(action);
          setAdminPasswordInput('');
          setAdminPasswordError(false);
      }
  };

  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string}) => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action.type === 'delete') {
          await proceedDeleteProject(action.title);
      }
  };

  const handleAdminPasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (adminPasswordInput === 'Michael@vit09') {
          setIsAdminAuth(true);
          setAdminPasswordError(false);
          if (adminActionPending) {
              executeAdminAction(adminActionPending);
          }
          setAdminActionPending(null);
      } else {
          setAdminPasswordError(true);
      }
  };"""

content_lf = content_lf.replace(old_check_admin, new_check_admin)


# Rename handleDeleteProject to proceedDeleteProject and create new handleDeleteProject
old_delete = """const handleDeleteProject = async (title: string) => {
        if (!checkAdminAuth()) return;"""

new_delete = """const handleDeleteProject = (title: string) => {
      // Use the custom modal instead of window.confirm
      requestAdminAction({type: 'delete', title});
  };

  const proceedDeleteProject = async (title: string) => {"""

content_lf = content_lf.replace(old_delete, new_delete)

# Also fix the call to setIsAddProjectOpen
old_add_1 = """onOpenAddProject={() => { if (checkAdminAuth()) setIsAddProjectOpen(true); }}"""
new_add_1 = """onOpenAddProject={() => requestAdminAction('add')}"""
content_lf = content_lf.replace(old_add_1, new_add_1)

# And ProjectCard uses `window.confirm` which we should remove, but we don't need to change ProjectCard because requestAdminAction does not use window.confirm. 
# Wait, let's remove window.confirm from ProjectCard just in case.
old_proj_card_del = """                onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm("Are you sure you want to delete this project?")) {
                        onDelete();
                    }
                }}"""
new_proj_card_del = """                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}"""
content_lf = content_lf.replace(old_proj_card_del, new_proj_card_del)


# Now add the modal UI
modal_ui = """            {/* Selected Project Detailed Overlay */}"""
new_modal_ui = """            {/* Admin Password Modal */}
            {adminActionPending && (
                <div className="fixed inset-0 z-[300] bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in duration-300 relative">
                        <button 
                            onClick={() => setAdminActionPending(null)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 p-1"
                        >
                            <X size={20} />
                        </button>
                        <h3 className="text-xl font-bold text-white mb-2">Admin Authentication</h3>
                        <p className="text-sm text-zinc-400 mb-6">Please enter the password to {adminActionPending === 'add' ? 'add a new project' : 'delete this project'}.</p>
                        
                        <form onSubmit={handleAdminPasswordSubmit} className="space-y-4">
                            <div>
                                <input 
                                    type="password" 
                                    autoFocus
                                    placeholder="Enter admin password" 
                                    value={adminPasswordInput}
                                    onChange={(e) => setAdminPasswordInput(e.target.value)}
                                    className={`w-full bg-zinc-950 border ${adminPasswordError ? 'border-red-500' : 'border-zinc-800'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors`}
                                />
                                {adminPasswordError && (
                                    <p className="text-red-500 text-xs mt-2">Incorrect password.</p>
                                )}
                            </div>
                            <button 
                                type="submit"
                                className="w-full bg-cyan-500 text-zinc-950 font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Selected Project Detailed Overlay */}"""
content_lf = content_lf.replace(modal_ui, new_modal_ui)


with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
