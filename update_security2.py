import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 2. Modify handleDeleteProject
old_delete_regex = r"const handleDeleteProject = async \(title: string\) => \{[\s\S]*?handleFirestoreError\(error, OperationType.WRITE, 'projects'\);\n\s*\}\n\s*\};"

new_delete = """const handleDeleteProject = async (title: string) => {
        if (!checkAdminAuth()) return;
        // Check if it's a custom project
        const customProj = customProjects.find(p => p.title === title);
        const isCustom = !!customProj;
        
        try {
            const docId = title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            if (isCustom) {
                // Save for undo
                setLastDeletedProject({ title, isCustom: true, data: customProj });
                // Delete the custom project doc from Firestore
                await deleteDoc(doc(db, 'custom_projects', docId));
            } else {
                // Save for undo
                setLastDeletedProject({ title, isCustom: false });
                // For default projects, hide them globally by creating a hidden_projects entry
                await setDoc(doc(db, 'hidden_projects', docId), {
                    title,
                    hiddenAt: new Date().toISOString()
                });
            }
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'projects');
        }
  };"""

content_lf = re.sub(old_delete_regex, new_delete, content_lf)

# 3. Modify handleSaveProject
old_save_regex = r"const handleSaveProject = async \(project: Project\) => \{[\s\S]*?handleFirestoreError\(error, OperationType.WRITE, 'custom_projects'\);\n\s*\}\n\s*\};"

new_save = """const handleSaveProject = async (project: Project) => {
        try {
            // Standardize title-based document ID matching isValidId constraint from rules
            const docId = project.title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            await setDoc(doc(db, 'custom_projects', docId), {
                title: project.title,
                description: project.description || '',
                tags: project.tags || [],
                link: project.link || '',
                website: project.website || '',
                features: project.features || [],
                updatedAt: serverTimestamp()
            });
            setIsAddProjectOpen(false);
            setLastAddedProject(project.title);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'custom_projects');
        }
  };"""

content_lf = re.sub(old_save_regex, new_save, content_lf)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
