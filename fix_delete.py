import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_delete_regex = r"  const handleDeleteProject = async \(title: string\) => \{[\s\S]*?handleFirestoreError\(error, OperationType.DELETE, 'projects'\);\n\s*\}\n  \};"

new_delete = """  const handleDeleteProject = (title: string) => {
      requestAdminAction({type: 'delete', title});
  };

  const proceedDeleteProject = async (title: string) => {
        const customProj = customProjects.find(p => p.title === title);
        const isCustom = !!customProj;
        
        try {
            const docId = title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            if (isCustom) {
                setLastDeletedProject({ title, isCustom: true, data: customProj });
                await deleteDoc(doc(db, 'custom_projects', docId));
            } else {
                setLastDeletedProject({ title, isCustom: false });
                await setDoc(doc(db, 'hidden_projects', docId), {
                    title: title,
                    hiddenAt: serverTimestamp()
                });
            }
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, 'projects');
        }
  };"""

content_lf = re.sub(old_delete_regex, new_delete, content_lf)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
