import re

filepath = "./components/ModernDashboard.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

is_crlf = "\r\n" in content
content_lf = content.replace("\r\n", "\n")

# 1. Add customProjectTitles to FullPortfolioViewProps
content_lf = content_lf.replace(
    "    onDeleteProject: (title: string) => void;",
    "    onDeleteProject: (title: string) => void;\n    customProjectTitles: string[];"
)

# 2. Add customProjectTitles to FullPortfolioView arguments
content_lf = content_lf.replace(
    "const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {",
    "const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {"
)

# 3. Add onDelete to ProjectCard inside FullPortfolioView
old_proj_map = """                    {projects.map((proj, i) => (
                        <ProjectCard 
                            key={i} 
                            project={proj} 
                                                        onClick={() => onSelectProject && onSelectProject(proj, i)}
                        />
                    ))}"""
new_proj_map = """                    {projects.map((proj, i) => (
                        <ProjectCard 
                            key={i} 
                            project={proj} 
                            onDelete={customProjectTitles.includes(proj.title) ? () => onDeleteProject(proj.title) : undefined}
                            onClick={() => onSelectProject && onSelectProject(proj, i)}
                        />
                    ))}"""
content_lf = content_lf.replace(old_proj_map, new_proj_map)

# 4. Update the two places where FullPortfolioView is used to pass customProjectTitles
# Place 1
old_full_use_1 = """                            onOpenAddProject={() => requestAdminAction('add')}
                            onDeleteProject={handleDeleteProject}
                            onSelectProject={(proj, idx) => setSelectedProject({ project: proj, index: idx })}"""
new_full_use_1 = """                            onOpenAddProject={() => requestAdminAction('add')}
                            onDeleteProject={handleDeleteProject}
                            customProjectTitles={customProjects.map(p => p.title)}
                            onSelectProject={(proj, idx) => setSelectedProject({ project: proj, index: idx })}"""
content_lf = content_lf.replace(old_full_use_1, new_full_use_1)

with open(filepath, "w", encoding="utf-8") as f:
    if is_crlf:
        f.write(content_lf.replace("\n", "\r\n"))
    else:
        f.write(content_lf)

print("Done")
