import React from 'react';
import { HardDrive, FileText, Folder, Monitor, ArrowLeft, ArrowRight, Search, ChevronDown } from 'lucide-react';

interface ExplorerProps {
  onOpenWindow: (id: string) => void;
  resumeLink: string;
  onEditResumeLink: () => void;
}

export const Explorer: React.FC<ExplorerProps> = ({ onOpenWindow, resumeLink, onEditResumeLink }) => {
  return (
    <div className="h-full flex flex-col bg-white font-sans text-sm select-none">
      {/* Toolbar */}
      <div className="h-16 bg-[#ECE9D8] border-b border-gray-300 flex flex-col px-2 justify-center gap-1">
          <div className="flex items-center gap-2 text-gray-600">
             <button className="p-1 hover:bg-white/50 rounded-full"><ArrowLeft size={16}/></button>
             <button className="p-1 hover:bg-white/50 rounded-full"><ArrowRight size={16}/></button>
             <div className="h-4 w-px bg-gray-400 mx-1"></div>
             <button className="flex items-center gap-1 px-2 py-0.5 border border-transparent hover:border-gray-400 hover:bg-white rounded">
                 <Search size={14}/> <span>Search</span>
             </button>
             <button className="flex items-center gap-1 px-2 py-0.5 border border-transparent hover:border-gray-400 hover:bg-white rounded">
                 <Folder size={14}/> <span>Folders</span>
             </button>
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-300 px-2 py-0.5 rounded-sm text-xs">
              <span className="text-gray-500">Address</span>
              <div className="flex-1 flex items-center gap-1">
                 <HardDrive size={12} className="text-gray-500"/>
                 <span>My Computer</span>
                 <ChevronDown size={10} className="ml-auto"/>
              </div>
          </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="hidden sm:flex w-48 bg-gradient-to-b from-[#7CA0DA] to-[#5D80B9] text-white p-4 flex-col gap-4 shrink-0">
              <div>
                  <h3 className="font-bold mb-1 text-[13px] flex items-center gap-1">
                      <Folder size={14} /> System Tasks
                  </h3>
                  <ul className="text-xs pl-4 space-y-1 text-[#0C246B]">
                      <li 
                          className="cursor-pointer hover:underline hover:text-blue-800" 
                          onClick={() => onOpenWindow('portfolio')}
                      >
                          View System Info
                      </li>
                      <li 
                          className="cursor-pointer hover:underline hover:text-blue-800 font-bold flex items-center gap-1 mt-1" 
                          onClick={onEditResumeLink}
                      >
                          <span className="text-[10px] opacity-70">►</span> Change Resume Link
                      </li>
                      <li className="cursor-not-allowed opacity-60 mt-1">Add or remove programs</li>
                      <li className="cursor-not-allowed opacity-60">Change a setting</li>
                  </ul>
              </div>
              <div>
                  <h3 className="font-bold mb-1 text-[13px] flex items-center gap-1">
                      <HardDrive size={14} /> Other Places
                  </h3>
                  <ul className="text-xs pl-4 space-y-1 text-[#0C246B]">
                      <li className="cursor-pointer hover:underline hover:text-blue-800">My Network Places</li>
                      <li className="cursor-pointer hover:underline hover:text-blue-800">My Documents</li>
                      <li className="cursor-pointer hover:underline hover:text-blue-800">Control Panel</li>
                  </ul>
              </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white p-4 overflow-y-auto">
              <h2 className="font-bold text-gray-700 mb-2 border-b border-gray-200 pb-1">Files Stored on This Computer</h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-4">
                  <div 
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                    onClick={() => window.open(resumeLink, '_blank')}
                  >
                      <img src="https://win98icons.alexmeub.com/icons/png/pdf-0.png" alt="Resume" className="w-10 h-10 opacity-90 group-hover:opacity-100" />
                      <span className="text-xs text-center group-hover:text-blue-600 group-hover:underline">Resume.pdf</span>
                  </div>

                  <div 
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                    onClick={() => onOpenWindow('portfolio')}
                  >
                      <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png" alt="Portfolio" className="w-10 h-10 opacity-90 group-hover:opacity-100" />
                      <span className="text-xs text-center group-hover:text-blue-600 group-hover:underline">Portfolio.exe</span>
                  </div>

                   <div className="flex flex-col items-center gap-1 group cursor-pointer">
                      <img src="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png" alt="Projects" className="w-10 h-10 opacity-90 group-hover:opacity-100" />
                      <span className="text-xs text-center group-hover:text-blue-600 group-hover:underline">Projects</span>
                  </div>
              </div>

              <h2 className="font-bold text-gray-700 mb-2 mt-8 border-b border-gray-200 pb-1">Hard Disk Drives</h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
                   <div className="flex items-center gap-2 group cursor-pointer hover:bg-blue-50 p-2 rounded border border-transparent hover:border-blue-100">
                      <img src="https://win98icons.alexmeub.com/icons/png/hard_disk_drive-2.png" alt="Drive C" className="w-10 h-10" />
                      <div>
                          <div className="text-xs font-bold">Local Disk (C:)</div>
                          <div className="text-[10px] text-gray-500">Free Space: 12GB</div>
                      </div>
                   </div>
              </div>
          </div>
      </div>
    </div>
  );
};