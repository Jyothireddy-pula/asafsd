import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. ProjectCard Props
content_lf = content_lf.replace("onDelete?: () => void, ", "")
content_lf = content_lf.replace("onDelete, ", "")

# 2. ProjectCard JSX
old_project_card_jsx = """        {onDelete && (
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    if(window.confirm('Are you sure you want to delete this project?')) {
                        onDelete();
                    }
                }}
                className="absolute top-3 right-3 z-20 p-2 bg-red-600/95 text-white rounded-full shadow-md hover:bg-red-600 hover:scale-110 transition-all duration-200"
                title="Delete Project"
            >
                <Trash2 size={15} />
            </button>
        )}"""
content_lf = content_lf.replace(old_project_card_jsx, "")

# 3. FullPortfolioViewProps
content_lf = content_lf.replace("    onDeleteProject: (title: string) => void;\n", "")
content_lf = content_lf.replace("onDeleteProject, ", "")
content_lf = content_lf.replace("onDelete={() => onDeleteProject(proj.title)}\n", "")

# 4. Remove handleDeleteProject and proceedDeleteProject
old_delete_funcs_regex = r"  const handleDeleteProject = \(title: string\) => \{[\s\S]*?handleFirestoreError\(error, OperationType\.DELETE, 'projects'\);\n        \}\n  \};"
content_lf = re.sub(old_delete_funcs_regex, "", content_lf)

# 5. Usage of handleDeleteProject in ModernDashboard.tsx
content_lf = content_lf.replace("onDeleteProject={handleDeleteProject}\n", "")
content_lf = content_lf.replace("onDelete={() => handleDeleteProject(proj.title)}\n", "")

# 6. Admin State and Functions
content_lf = content_lf.replace("  const [lastDeletedProject, setLastDeletedProject] = useState<{title: string, isCustom: boolean, data?: any} | null>(null);\n", "")

content_lf = content_lf.replace("'add' | {type: 'delete', title: string} | 'view_messages'", "'add' | 'view_messages'")

content_lf = content_lf.replace("""      } else if (action.type === 'delete') {
          await proceedDeleteProject(action.title);""", "")

# 7. handleUndoDelete
old_undo_delete_regex = r"  const handleUndoDelete = async \(\) => \{[\s\S]*?console\.error\(\"Undo error\", error\);\n      \}\n  \};\n\n"
content_lf = re.sub(old_undo_delete_regex, "", content_lf)

# 8. Undo UI for delete
old_undo_ui_regex = r"                    \{lastDeletedProject && \([\s\S]*?</div>\n                    \)\}\n"
content_lf = re.sub(old_undo_ui_regex, "", content_lf)
content_lf = content_lf.replace("(lastDeletedProject || lastAddedProject)", "lastAddedProject")

# 9. Admin Password UI Text
content_lf = content_lf.replace("adminActionPending === 'add' ? 'add a new project' : adminActionPending === 'view_messages' ? 'view messages' : 'delete this project'", "adminActionPending === 'add' ? 'add a new project' : 'view messages'")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
