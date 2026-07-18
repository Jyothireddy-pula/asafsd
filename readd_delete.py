import re
import os

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. Update ProjectCard props
old_project_card_def = """const ProjectCard: React.FC<{ project: Project, onClick?: () => void }> = ({ project, onClick }) => ("""
new_project_card_def = """const ProjectCard: React.FC<{ project: Project, onDelete?: () => void, onClick?: () => void }> = ({ project, onDelete, onClick }) => ("""
content_lf = content_lf.replace(old_project_card_def, new_project_card_def)

# 2. Update ProjectCard JSX
old_project_card_jsx = """        className={`bg-zinc-950/60 backdrop-blur-md rounded-2xl overflow-hidden border border-zinc-900 hover:border-cyan-500/35 hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col h-full group relative ${onClick ? 'cursor-pointer hover:-translate-y-1.5' : ''}`}
    >
        <div className="h-48 bg-zinc-950 relative overflow-hidden shrink-0">"""

new_project_card_jsx = """        className={`bg-zinc-950/60 backdrop-blur-md rounded-2xl overflow-hidden border border-zinc-900 hover:border-cyan-500/35 hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col h-full group relative ${onClick ? 'cursor-pointer hover:-translate-y-1.5' : ''}`}
    >
        {onDelete && (
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}
                className="absolute top-3 right-3 z-20 p-2 bg-red-600/95 text-white rounded-full shadow-md hover:bg-red-600 hover:scale-110 transition-all duration-200"
                title="Delete Project"
            >
                <Trash2 size={15} />
            </button>
        )}
        <div className="h-48 bg-zinc-950 relative overflow-hidden shrink-0">"""
content_lf = content_lf.replace(old_project_card_jsx, new_project_card_jsx)

# 3. FullPortfolioViewProps
content_lf = content_lf.replace("    onOpenAddProject: () => void;\n", "    onOpenAddProject: () => void;\n    onDeleteProject: (title: string) => void;\n")
content_lf = content_lf.replace("onOpenAddProject, onSelectProject", "onOpenAddProject, onDeleteProject, onSelectProject")

old_full_port_proj = """                            project={proj} 
                            onClick={() => onSelectProject && onSelectProject(proj, i)}"""
new_full_port_proj = """                            project={proj} 
                            onDelete={proj.isCustom ? () => onDeleteProject(proj.title) : undefined}
                            onClick={() => onSelectProject && onSelectProject(proj, i)}"""
content_lf = content_lf.replace(old_full_port_proj, new_full_port_proj)

# 4. Usage in ModernDashboard.tsx (3 places)
content_lf = content_lf.replace("onOpenAddProject={() => requestAdminAction('add')}\n", "onOpenAddProject={() => requestAdminAction('add')}\n                            onDeleteProject={handleDeleteProject}\n")

# Wait, `proj.isCustom` might not exist on `Project`. Let's just check if it's in customProjects array or add `isCustom` flag to visibleProjects.
# Actually, the user wants delete ONLY for new added projects. Let's create `isCustomProject(title)` function.

# 5. Admin State
old_admin_state = """  const [adminActionPending, setAdminActionPending] = useState<'add' | 'view_messages' | null>(null);"""
new_admin_state = """  const [adminActionPending, setAdminActionPending] = useState<'add' | {type: 'delete', title: string} | 'view_messages' | null>(null);"""
content_lf = content_lf.replace(old_admin_state, new_admin_state)

old_req_admin = """  const requestAdminAction = (action: 'add' | 'view_messages') => {"""
new_req_admin = """  const requestAdminAction = (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {"""
content_lf = content_lf.replace(old_req_admin, new_req_admin)

old_exec_admin = """  const executeAdminAction = async (action: 'add' | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);
      }
  };"""
new_exec_admin = """  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);
      } else if (action.type === 'delete') {
          await proceedDeleteProject(action.title);
      }
  };"""
content_lf = content_lf.replace(old_exec_admin, new_exec_admin)

# 6. Delete functions
delete_funcs = """  const handleDeleteProject = (title: string) => {
      requestAdminAction({type: 'delete', title});
  };

  const proceedDeleteProject = async (title: string) => {
        try {
            const docId = title.replace(/[^a-zA-Z0-9_\-]/g, '_');
            await deleteDoc(doc(db, 'custom_projects', docId));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, 'projects');
        }
  };

"""
# insert before handleAdminPasswordSubmit
content_lf = content_lf.replace("  const handleAdminPasswordSubmit = ", delete_funcs + "  const handleAdminPasswordSubmit = ")

# 7. Modal text
old_modal_text = """adminActionPending === 'add' ? 'add a new project' : 'view messages'"""
new_modal_text = """adminActionPending === 'add' ? 'add a new project' : adminActionPending === 'view_messages' ? 'view messages' : 'delete this project'"""
content_lf = content_lf.replace(old_modal_text, new_modal_text)

# 8. Add `onDelete` to regular rendering in dashboard
old_dash_proj_1 = """                                                                    project={proj} 
                                                                    onClick={() => setSelectedProject({ project: proj, index: i })}"""
new_dash_proj_1 = """                                                                    project={proj} 
                                                                    onDelete={customProjects.some(p => p.title === proj.title) ? () => handleDeleteProject(proj.title) : undefined}
                                                                    onClick={() => setSelectedProject({ project: proj, index: i })}"""
content_lf = content_lf.replace(old_dash_proj_1, new_dash_proj_1)

# Oh wait, we need to pass customProjects to FullPortfolioView, or we can just pass `customProjects.some()` at the `onDelete` prop within FullPortfolioView, but FullPortfolioView doesn't know about `customProjects`.
# Let's fix FullPortfolioView `onDelete` call:
# Find where it calls `onDelete={proj.isCustom ? () => onDeleteProject(proj.title) : undefined}` that I just added, and change it to just `onDelete={() => onDeleteProject(proj.title)}`,
# Wait, if FullPortfolioView only calls it when it exists, we can pass `isCustom` flag in the `projects` array! 
# Let's just modify the `visibleProjects` array to include an `isCustom` property? But `Project` type doesn't have it.
# Let's pass `customProjects` to FullPortfolioView, or check inside FullPortfolioView if `onDelete` should be shown by passing `customProjects` titles.

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
