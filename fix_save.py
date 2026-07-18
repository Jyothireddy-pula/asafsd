import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_save = """  const handleSaveProject = async (project: Project) => {
        try {
            // Standardize title-based document ID matching isValidId constraint from rules
            const docId = project.title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            await setDoc(doc(db, 'custom_projects', docId), {"""

new_save = """  const handleSaveProject = async (project: Project) => {
        if (!project.title || !project.description) {
            alert('Title and description are required.');
            return;
        }
        try {
            // Standardize title-based document ID matching isValidId constraint from rules
            const docId = project.title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            await setDoc(doc(db, 'custom_projects', docId), {"""

content_lf = content_lf.replace(old_save, new_save)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
