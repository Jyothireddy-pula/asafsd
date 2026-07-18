import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

old_str = """                                                                <ProjectCard 
                                                                    key={i} 
                                                                    project={proj} 
                                                                                                                                        onClick={() => setSelectedProject({ project: proj, index: i })}
                                                                />"""

new_str = """                                                                <ProjectCard 
                                                                    key={i} 
                                                                    project={proj} 
                                                                    onDelete={customProjects.some(p => p.title === proj.title) ? () => handleDeleteProject(proj.title) : undefined}
                                                                    onClick={() => setSelectedProject({ project: proj, index: i })}
                                                                />"""

content_lf = content_lf.replace(old_str, new_str)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
