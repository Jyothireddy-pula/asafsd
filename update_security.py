import os
import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. Add `isAdminAuth` and undo states
states_to_add = """  // Sidebar resizing states"""
new_states = """  // Admin state
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [lastDeletedProject, setLastDeletedProject] = useState<{title: string, isCustom: boolean, data?: any} | null>(null);
  const [lastAddedProject, setLastAddedProject] = useState<string | null>(null);

  const checkAdminAuth = () => {
      if (isAdminAuth) return true;
      const pass = prompt("Enter admin password to perform this action:");
      if (pass === "Michael@vit09") {
          setIsAdminAuth(true);
          return true;
      } else {
          if (pass !== null) alert("Incorrect password");
          return false;
      }
  };

  const handleUndoDelete = async () => {
      if (!lastDeletedProject) return;
      try {
          if (lastDeletedProject.isCustom && lastDeletedProject.data) {
              const docId = lastDeletedProject.title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
              await setDoc(doc(db, 'custom_projects', docId), lastDeletedProject.data);
          } else {
              const docId = lastDeletedProject.title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
              await deleteDoc(doc(db, 'hidden_projects', docId));
          }
          setLastDeletedProject(null);
      } catch (error) {
          console.error("Undo error", error);
      }
  };

  const handleUndoAdd = async () => {
      if (!lastAddedProject) return;
      try {
          const docId = lastAddedProject.replace(/[^a-zA-Z0-9_\\-]/g, '_');
          await deleteDoc(doc(db, 'custom_projects', docId));
          setLastAddedProject(null);
      } catch (error) {
          console.error("Undo error", error);
      }
  };

  // Sidebar resizing states"""

if states_to_add in content_lf and "const [isAdminAuth" not in content_lf:
    content_lf = content_lf.replace(states_to_add, new_states)
    print("Added states.")

# 2. Modify handleDeleteProject
old_delete = """  const handleDeleteProject = async (title: string) => {
        // Check if it's a custom project
        const isCustom = customProjects.some(p => p.title === title);
        
        try {
            const docId = title.replace(/[^a-zA-Z0-9_\\-]/g, '_');
            if (isCustom) {
                // Delete the custom project doc from Firestore
                await deleteDoc(doc(db, 'custom_projects', docId));
            } else {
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

new_delete = """  const handleDeleteProject = async (title: string) => {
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

if old_delete in content_lf:
    content_lf = content_lf.replace(old_delete, new_delete)
    print("Replaced handleDeleteProject")
else:
    print("Could not find handleDeleteProject")

# 3. Modify handleSaveProject
old_save = """  const handleSaveProject = async (project: Project) => {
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
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'custom_projects');
        }
  };"""

new_save = """  const handleSaveProject = async (project: Project) => {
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

if old_save in content_lf:
    content_lf = content_lf.replace(old_save, new_save)
    print("Replaced handleSaveProject")
else:
    print("Could not find handleSaveProject")

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)
