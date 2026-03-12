import React, { useState } from 'react';
import { 
  Menu, 
  Minus, 
  Plus, 
  Maximize, 
  RotateCw, 
  Printer, 
  MoreVertical, 
  Download, 
  Search,
  PanelLeft
} from 'lucide-react';
import { RESUME_DATA } from '../constants';

// --- Reusable Styles ---
const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-[14px] font-bold uppercase border-b border-gray-300 pb-1 mb-2 mt-4 tracking-wide text-[#2c3e50] font-serif">
    {children}
  </h2>
);

const LinkIcon = () => (
    <svg className="w-3 h-3 inline-block ml-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

// --- Resume Page Content 1 ---
const ResumePage1 = () => {
    return (
        <div className="w-full h-full p-[48px] text-[10.5px] leading-relaxed font-serif text-gray-900 bg-white">
            {/* Header */}
            <div className="text-center mb-6">
                <div className="text-right text-[9px] text-gray-500 italic mb-2">Last updated in JUNE 2025</div>
                <h1 className="text-[28px] font-bold tracking-wider mb-2 font-serif text-black">{RESUME_DATA.name.toUpperCase()}</h1>
                <div className="flex justify-center items-center gap-4 text-[10px] text-gray-700 font-sans">
                    <span className="flex items-center gap-1">📍 {RESUME_DATA.location}</span>
                    <span className="flex items-center gap-1">✉ {RESUME_DATA.email}</span>
                    <span className="flex items-center gap-1">📞 {RESUME_DATA.phone}</span>
                </div>
                <div className="flex justify-center gap-4 mt-1 font-sans text-blue-700 font-medium relative z-10">
                    <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline cursor-pointer">LinkedIn Profile</a>
                    <a href={RESUME_DATA.social.github} target="_blank" rel="noopener noreferrer" className="hover:underline cursor-pointer">Github Profile</a>
                </div>
            </div>

            {/* About */}
            <SectionTitle>About</SectionTitle>
            <p className="text-justify mb-4 font-sans text-gray-800">
                {RESUME_DATA.about}
            </p>

            {/* Education */}
            <SectionTitle>Education</SectionTitle>
            <div className="flex justify-between items-start mb-1 font-sans">
                <div className="font-bold text-[11px]">{RESUME_DATA.education.university}</div>
                <div className="italic text-gray-600">{RESUME_DATA.education.period}</div>
            </div>
            <div className="font-sans mb-4">
                {RESUME_DATA.education.degree} • <span className="font-bold">CGPA: {RESUME_DATA.education.cgpa}</span>
            </div>

            {/* Experience */}
            <SectionTitle>Experience</SectionTitle>
            {RESUME_DATA.experience.map((exp, index) => (
                <div key={index}>
                    <div className="flex justify-between items-start mb-1 font-sans">
                        <div className="font-bold text-[11px]">{exp.role} <span className="font-normal italic text-gray-600">({exp.company})</span></div>
                        <div className="italic text-gray-600">{exp.period}</div>
                    </div>
                    <ul className="list-disc ml-5 space-y-0.5 font-sans mb-4 text-gray-800 marker:text-gray-500">
                        {exp.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                        ))}
                    </ul>
                </div>
            ))}

            {/* Projects */}
            <SectionTitle>Projects</SectionTitle>
            
            {/* Project 1 */}
            <div className="mb-3 font-sans relative z-10">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-[11px]">{RESUME_DATA.projects[0].title} – {RESUME_DATA.projects[0].description}</h3>
                    <a href={RESUME_DATA.projects[0].link} target="_blank" rel="noopener noreferrer" className="text-blue-600 italic text-[10px] hover:underline cursor-pointer flex items-center">PROJECT LINK <LinkIcon/></a>
                </div>
                <ul className="list-disc ml-5 space-y-0.5 text-gray-800 marker:text-gray-500">
                    {RESUME_DATA.projects[0].features.map((feature, i) => (
                         <li key={i}>{feature}</li>
                    ))}
                    <li><span className="font-medium">Tools Used:</span> {RESUME_DATA.projects[0].tags.join(" — ")}</li>
                </ul>
            </div>

            {/* Project 2 */}
            <div className="font-sans relative z-10">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-[11px]">{RESUME_DATA.projects[1].title} : {RESUME_DATA.projects[1].description}</h3>
                    <a href={RESUME_DATA.projects[1].link} target="_blank" rel="noopener noreferrer" className="text-blue-600 italic text-[10px] hover:underline cursor-pointer flex items-center">PROJECT LINK <LinkIcon/></a>
                </div>
                <ul className="list-disc ml-5 space-y-0.5 text-gray-800 marker:text-gray-500">
                    {RESUME_DATA.projects[1].features.map((feature, i) => (
                         <li key={i}>{feature}</li>
                    ))}
                    <li><span className="font-medium">Tech Stack:</span> {RESUME_DATA.projects[1].tags.join(", ")}</li>
                </ul>
            </div>

             {/* Footer Page Number */}
             <div className="absolute bottom-10 left-0 right-0 text-center text-[9px] text-gray-400 italic font-serif">
                JYOTHI REDDY PULA - Page 1 of 2
            </div>
        </div>
    );
};

// --- Resume Page Content 2 ---
const ResumePage2 = () => {
    return (
        <div className="w-full h-full p-[48px] text-[10.5px] leading-relaxed font-serif text-gray-900 pt-12 bg-white">
            
            {/* Project 3 */}
            <div className="mb-3 font-sans relative z-10">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-[11px] leading-tight max-w-[80%]">{RESUME_DATA.projects[2].title} :- {RESUME_DATA.projects[2].description}</h3>
                    <a href={RESUME_DATA.projects[2].link} target="_blank" rel="noopener noreferrer" className="text-blue-600 italic text-[10px] hover:underline shrink-0 cursor-pointer flex items-center">LINK <LinkIcon/></a>
                </div>
                <div className="flex items-center gap-1 mb-1 text-[10px] text-gray-700">
                    <a href={RESUME_DATA.projects[2].link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        <span>Github project Link</span>
                    </a>
                </div>
                <ul className="list-disc ml-5 space-y-0.5 text-gray-800 marker:text-gray-500">
                    {RESUME_DATA.projects[2].features.map((feature, i) => (
                         <li key={i}>{feature}</li>
                    ))}
                    <li><span className="font-medium italic">Tech Stack:</span> {RESUME_DATA.projects[2].tags.join(", ")}.</li>
                </ul>
            </div>

             {/* Project 4 */}
             <div className="mb-4 font-sans relative z-10">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-[11px]">{RESUME_DATA.projects[3].title} – {RESUME_DATA.projects[3].description}</h3>
                    <a href={RESUME_DATA.projects[3].link} target="_blank" rel="noopener noreferrer" className="text-blue-600 italic text-[10px] hover:underline shrink-0 cursor-pointer flex items-center">PROJECT LINK <LinkIcon/></a>
                </div>
                <ul className="list-disc ml-5 space-y-0.5 text-gray-800 marker:text-gray-500">
                    {RESUME_DATA.projects[3].features.map((feature, i) => (
                         <li key={i}>{feature}</li>
                    ))}
                    <li><span className="font-medium">Tools Used:</span> {RESUME_DATA.projects[3].tags.join(", ")}</li>
                </ul>
            </div>

            {/* Technical Skills */}
            <SectionTitle>Technical Skills and Interests</SectionTitle>
            <div className="font-sans space-y-1 text-gray-800">
                <div className="flex"><span className="font-bold w-36 shrink-0">Programming:</span> <span>{RESUME_DATA.skills.programming.join(", ")}</span></div>
                <div className="flex"><span className="font-bold w-36 shrink-0">Web Development:</span> <span>{RESUME_DATA.skills.web.join(", ")}</span></div>
                <div className="flex"><span className="font-bold w-36 shrink-0">Backend & Databases:</span> <span>{RESUME_DATA.skills.backend.join(", ")}</span></div>
                <div className="flex"><span className="font-bold w-36 shrink-0">Tools & Platforms:</span> <span>{RESUME_DATA.skills.tools.join(", ")}</span></div>
                <div className="flex"><span className="font-bold w-36 shrink-0">Software Engineering:</span> <span>{RESUME_DATA.skills.softwareEng.join(", ")}</span></div>
                <div className="flex"><span className="font-bold w-36 shrink-0">Soft Skills:</span> <span>{RESUME_DATA.skills.softSkills.join(", ")}</span></div>
            </div>

            {/* Positions */}
            <SectionTitle>Positions of Responsibility</SectionTitle>
             <ul className="list-none space-y-1 font-sans text-gray-800">
                {RESUME_DATA.responsibilities.map((resp, i) => (
                    <li key={i} className="flex gap-2"><span className="text-gray-400">–</span> {resp}</li>
                ))}
             </ul>

            {/* Achievements */}
            <SectionTitle>Achievements</SectionTitle>
             <ul className="list-none space-y-1 font-sans text-gray-800">
                {RESUME_DATA.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-2"><span className="text-gray-400">–</span> {ach}</li>
                ))}
             </ul>

            {/* Footer Page Number */}
            <div className="absolute bottom-10 left-0 right-0 text-center text-[9px] text-gray-400 italic font-serif">
                JYOTHI REDDY PULA - Page 2 of 2
            </div>
        </div>
    );
};

export const PDFViewer = () => {

  const handleDownload = () => {
    const w = window.open('', '_blank');
    if(!w) {
        alert("Please allow popups to download the resume.");
        return;
    }
    
    const content = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Resume - ${RESUME_DATA.name}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&display=swap');
          body { font-family: 'Merriweather', serif; color: #1a202c; }
          h1 { font-size: 28px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
          h2 { font-size: 14px; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 16px; margin-bottom: 8px; color: #374151; }
          .section-title { font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #e5e7eb; padding-bottom: 2px; margin-bottom: 8px; margin-top: 16px; font-size: 11pt; color: #111827; }
          p, li { font-size: 10.5px; line-height: 1.5; color: #1f2937; }
          a { color: #2563eb; text-decoration: none; }
          a:hover { text-decoration: underline; }
          @media print {
            body { margin: 0; padding: 0; background: white; -webkit-print-color-adjust: exact; }
            .page-container { box-shadow: none; margin: 0; page-break-after: always; width: 210mm; height: 297mm; padding: 15mm; overflow: hidden; }
          }
          .page-container { width: 210mm; height: 297mm; padding: 15mm; margin: 0 auto; background: white; position: relative; }
        </style>
      </head>
      <body class="bg-gray-100">
        <div class="page-container">
           <div class="text-center mb-6">
               <h1 class="mb-2 text-2xl font-bold tracking-wider uppercase">${RESUME_DATA.name}</h1>
               <div class="flex justify-center gap-4 text-[10px] text-gray-700 font-sans mb-1">
                   <span>📍 ${RESUME_DATA.location}</span>
                   <span>✉ ${RESUME_DATA.email}</span>
                   <span>📞 ${RESUME_DATA.phone}</span>
               </div>
               <div class="flex justify-center gap-4 text-blue-700 font-medium text-[10px] font-sans">
                   <a href="${RESUME_DATA.social.linkedin}" target="_blank">LinkedIn</a>
                   <a href="${RESUME_DATA.social.github}" target="_blank">GitHub</a>
               </div>
           </div>
           
           <div class="mb-4">
              <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">About</h2>
              <p class="text-justify text-[10.5px]">${RESUME_DATA.about}</p>
           </div>

           <div class="mb-4">
              <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Education</h2>
              <div class="flex justify-between items-start mb-1 font-sans text-[11px]">
                  <span class="font-bold">${RESUME_DATA.education.university}</span>
                  <span class="italic text-gray-600">${RESUME_DATA.education.period}</span>
              </div>
              <div class="font-sans text-[10.5px]">
                  ${RESUME_DATA.education.degree} • <span class="font-bold">CGPA: ${RESUME_DATA.education.cgpa}</span>
              </div>
           </div>

           <div class="mb-4">
              <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Experience</h2>
              ${RESUME_DATA.experience.map(exp => `
                  <div class="mb-3">
                      <div class="flex justify-between items-start mb-1 font-sans text-[11px]">
                          <span class="font-bold">${exp.role} <span class="font-normal italic text-gray-600">(${exp.company})</span></span>
                          <span class="italic text-gray-600">${exp.period}</span>
                      </div>
                      <ul class="list-disc ml-5 space-y-0.5 font-sans text-[10.5px] text-gray-800">
                          ${exp.points.map(pt => `<li>${pt}</li>`).join('')}
                      </ul>
                  </div>
              `).join('')}
           </div>

           <div class="mb-4">
              <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Projects</h2>
              ${RESUME_DATA.projects.slice(0, 2).map(proj => `
                  <div class="mb-3 font-sans">
                      <div class="flex justify-between items-baseline mb-1">
                          <h3 class="font-bold text-[11px]">${proj.title} – ${proj.description}</h3>
                          <a href="${proj.link}" target="_blank" class="text-blue-600 italic text-[10px] hover:underline">Link ↗</a>
                      </div>
                      <ul class="list-disc ml-5 space-y-0.5 text-[10.5px] text-gray-800">
                          ${proj.features.map(f => `<li>${f}</li>`).join('')}
                          <li><span class="font-medium">Tools:</span> ${proj.tags.join(" — ")}</li>
                      </ul>
                  </div>
              `).join('')}
           </div>
           
           <div class="absolute bottom-10 left-0 right-0 text-center text-[9px] text-gray-400 italic font-serif">
                ${RESUME_DATA.name.toUpperCase()} - Page 1 of 2
           </div>
        </div>

        <div class="page-container" style="page-break-before: always;">
           <div class="pt-2">
               ${RESUME_DATA.projects.slice(2, 4).map(proj => `
                  <div class="mb-4 font-sans">
                      <div class="flex justify-between items-baseline mb-1">
                          <h3 class="font-bold text-[11px]">${proj.title} – ${proj.description}</h3>
                          <a href="${proj.link}" target="_blank" class="text-blue-600 italic text-[10px] hover:underline">Link ↗</a>
                      </div>
                      <ul class="list-disc ml-5 space-y-0.5 text-[10.5px] text-gray-800">
                          ${proj.features.map(f => `<li>${f}</li>`).join('')}
                          <li><span class="font-medium">Tools:</span> ${proj.tags.join(" — ")}</li>
                      </ul>
                  </div>
              `).join('')}

              <div class="mb-4">
                  <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Technical Skills</h2>
                  <div class="font-sans text-[10.5px] space-y-1">
                      <div class="flex"><span class="font-bold w-32 shrink-0">Programming:</span> <span>${RESUME_DATA.skills.programming.join(", ")}</span></div>
                      <div class="flex"><span class="font-bold w-32 shrink-0">Web Dev:</span> <span>${RESUME_DATA.skills.web.join(", ")}</span></div>
                      <div class="flex"><span class="font-bold w-32 shrink-0">Backend:</span> <span>${RESUME_DATA.skills.backend.join(", ")}</span></div>
                      <div class="flex"><span class="font-bold w-32 shrink-0">Tools:</span> <span>${RESUME_DATA.skills.tools.join(", ")}</span></div>
                      <div class="flex"><span class="font-bold w-32 shrink-0">AI/ML:</span> <span>${RESUME_DATA.skills.ai.join(", ")}</span></div>
                  </div>
              </div>

              <div class="mb-4">
                  <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Responsibility</h2>
                  <ul class="list-none space-y-1 font-sans text-[10.5px]">
                      ${RESUME_DATA.responsibilities.map(r => `<li class="flex gap-2"><span class="text-gray-400">–</span> ${r}</li>`).join('')}
                  </ul>
              </div>

              <div class="mb-4">
                  <h2 class="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2 text-gray-700">Achievements</h2>
                  <ul class="list-none space-y-1 font-sans text-[10.5px]">
                      ${RESUME_DATA.achievements.map(a => `<li class="flex gap-2"><span class="text-gray-400">–</span> ${a}</li>`).join('')}
                      ${RESUME_DATA.certifications.map(c => `<li class="flex gap-2"><span class="text-gray-400">–</span> ${c.title} (${c.issuer})</li>`).join('')}
                  </ul>
              </div>
           </div>
           
           <div class="absolute bottom-10 left-0 right-0 text-center text-[9px] text-gray-400 italic font-serif">
                ${RESUME_DATA.name.toUpperCase()} - Page 2 of 2
           </div>
        </div>

        <script>
            window.onload = function() {
                setTimeout(function() {
                    window.print();
                }, 500);
            };
        </script>
      </body>
      </html>
    `;
    
    w.document.write(content);
    w.document.close();
  };

  return (
    <div className="flex flex-col h-full bg-[#525659] font-sans select-none overflow-hidden">
      {/* PDF Viewer Toolbar */}
      <div className="h-14 bg-[#323639] flex items-center justify-between px-4 shadow-md shrink-0 z-20 text-[#f1f3f4]">
        <div className="flex items-center gap-4 w-1/3">
           <div className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-colors">
             <Menu size={20} />
           </div>
           <span className="font-medium text-sm truncate opacity-90">resume.pdf</span>
        </div>

        <div className="flex items-center justify-center gap-2 w-1/3 bg-[#323639]">
           <div className="h-8 bg-black/30 rounded flex items-center px-1 border border-white/10">
              <button className="p-1.5 hover:bg-white/10 rounded-sm text-gray-300 hover:text-white transition-colors">
                  <Minus size={16} />
              </button>
              <div className="w-px h-4 bg-white/10 mx-1"></div>
              <span className="text-xs px-2 min-w-[3rem] text-center font-medium">100%</span>
              <div className="w-px h-4 bg-white/10 mx-1"></div>
              <button className="p-1.5 hover:bg-white/10 rounded-sm text-gray-300 hover:text-white transition-colors">
                  <Plus size={16} />
              </button>
           </div>
           
           <div className="hidden md:flex gap-1 ml-2">
               <button className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Fit to page">
                   <Maximize size={18} />
               </button>
               <button className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Rotate">
                   <RotateCw size={18} />
               </button>
           </div>
        </div>

        <div className="flex items-center justify-end gap-2 w-1/3">
           <button 
             onClick={handleDownload}
             className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block" title="Download / Print"
           >
              <Download size={20} />
           </button>
           <button 
             onClick={handleDownload}
             className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block" title="Print"
           >
              <Printer size={20} />
           </button>
           <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <MoreVertical size={20} />
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
         {/* Sidebar Thumbnails (Desktop) */}
         <div className="hidden lg:flex flex-col w-64 bg-[#323639] border-r border-black/20 overflow-y-auto p-6 gap-6 shrink-0 z-10 custom-scrollbar-dark">
             <div className="group cursor-pointer">
                 <div className="w-full aspect-[1/1.4] bg-white shadow-lg relative overflow-hidden ring-2 ring-blue-500/50 opacity-100 transition-all">
                     <div className="origin-top-left scale-[0.25] w-[400%] h-[400%]">
                        <ResumePage1 />
                     </div>
                 </div>
                 <div className="text-center text-xs text-gray-400 mt-2 font-medium group-hover:text-white">1</div>
             </div>
             <div className="group cursor-pointer">
                 <div className="w-full aspect-[1/1.4] bg-white shadow-lg relative overflow-hidden opacity-60 hover:opacity-100 transition-all hover:ring-2 hover:ring-white/20">
                     <div className="origin-top-left scale-[0.25] w-[400%] h-[400%]">
                        <ResumePage2 />
                     </div>
                 </div>
                 <div className="text-center text-xs text-gray-400 mt-2 font-medium group-hover:text-white">2</div>
             </div>
         </div>

         {/* Main Scroll Area */}
         <div className="flex-1 overflow-y-auto bg-[#525659] p-4 md:p-8 flex flex-col items-center gap-6 shadow-inner custom-scrollbar-dark select-text">
            
            {/* Page 1 */}
            <div className="bg-white text-black w-full max-w-[850px] aspect-[1/1.414] shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative">
                <ResumePage1 />
            </div>

            {/* Page 2 */}
            <div className="bg-white text-black w-full max-w-[850px] aspect-[1/1.414] shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative">
                <ResumePage2 />
            </div>

            {/* Bottom spacer */}
            <div className="h-20"></div>
         </div>
         
         {/* Floating Action Button for Mobile */}
         <div className="absolute bottom-6 right-6 lg:hidden z-30">
            <button 
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full shadow-xl transition-colors"
            >
               <Download size={24} />
            </button>
         </div>
      </div>
    </div>
  );
};