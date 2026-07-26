import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. Fix executeAdminAction
old_exec = """  const executeAdminAction = async (action: 'add' | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);

      }
  };"""
new_exec = """  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);
      } else if (action.type === 'delete') {
          await proceedDeleteProject(action.title);
      }
  };"""
if old_exec in content_lf:
    content_lf = content_lf.replace(old_exec, new_exec)
else:
    # try regex if exact match fails
    content_lf = re.sub(
        r"const executeAdminAction = async \(action: 'add' \| 'view_messages'\) => \{[\s\S]*?setIsMessagesOpen\(true\);\s*\}\s*\};",
        new_exec,
        content_lf
    )

# 2. Add Menu to lucide-react import
if "Menu" not in content_lf:
    content_lf = re.sub(r"from 'lucide-react';", r", Menu } from 'lucide-react';", content_lf)
    content_lf = content_lf.replace("}, Menu", ", Menu")
    
with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
