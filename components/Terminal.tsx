import React, { useState, useEffect, useRef } from 'react';
import { RESUME_DATA } from '../constants';

interface TerminalProps {
  onOpenWindow: (id: string) => void;
  onClose: () => void;
  resumeLink: string;
}

export const Terminal: React.FC<TerminalProps> = ({ onOpenWindow, onClose, resumeLink }) => {
  const [history, setHistory] = useState<Array<{type: 'input' | 'output', content: React.ReactNode}>>([
    { type: 'output', content: 'Welcome to Jyothi_OS Terminal v1.0. Type "help" for available commands.' }
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    inputRef.current?.focus();
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const args = trimmedCmd.split(' ');
    const command = args[0];

    const newHistory = [...history, { type: 'input' as const, content: cmd }];

    switch (command) {
      case 'help':
        newHistory.push({ type: 'output', content: 
          <div className="space-y-1 text-green-300">
            <div>Available commands:</div>
            <div className="pl-4">help      - Show this help message</div>
            <div className="pl-4">ls        - List directory contents</div>
            <div className="pl-4">whoami    - Display current user info</div>
            <div className="pl-4">about     - Display bio</div>
            <div className="pl-4">open [app]- Open application (portfolio, resume, computer)</div>
            <div className="pl-4">clear     - Clear terminal screen</div>
            <div className="pl-4">exit      - Close terminal</div>
          </div>
        });
        break;
      case 'ls':
        newHistory.push({ type: 'output', content: 
          <div className="grid grid-cols-2 gap-2 max-w-xs text-blue-300">
            <span>resume.pdf</span>
            <span className="text-blue-500 font-bold">projects/</span>
            <span>contact.txt</span>
            <span className="text-blue-500 font-bold">system/</span>
            <span>portfolio.exe</span>
          </div>
        });
        break;
      case 'whoami':
        newHistory.push({ type: 'output', content: `${RESUME_DATA.name} | ${RESUME_DATA.role}` });
        break;
      case 'about':
        newHistory.push({ type: 'output', content: RESUME_DATA.about });
        break;
      case 'open':
        if (args[1] === 'portfolio') {
          onOpenWindow('portfolio');
          newHistory.push({ type: 'output', content: 'Launching Portfolio Manager...' });
        } else if (args[1] === 'resume') {
          window.open(resumeLink, '_blank');
          newHistory.push({ type: 'output', content: 'Opening Resume in Google Drive...' });
        } else if (args[1] === 'computer') {
          onOpenWindow('explorer');
          newHistory.push({ type: 'output', content: 'Opening File Explorer...' });
        } else {
          newHistory.push({ type: 'output', content: 'Usage: open [portfolio | resume | computer]' });
        }
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        onClose();
        return;
      case '':
        break;
      default:
        newHistory.push({ type: 'output', content: `Command not found: ${command}. Type "help" for list.` });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <div 
      className="h-full bg-black/90 text-green-500 font-mono text-sm p-4 overflow-y-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="space-y-2">
        {history.map((entry, i) => (
          <div key={i} className={entry.type === 'input' ? 'flex gap-2' : ''}>
            {entry.type === 'input' && <span className="text-blue-400 select-none">guest@jyothi-pc:~$</span>}
            <div>{entry.content}</div>
          </div>
        ))}
      </div>
      
      <div className="flex gap-2 mt-2">
        <span className="text-blue-400 select-none">guest@jyothi-pc:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none border-none text-green-500 focus:ring-0"
          autoFocus
          autoComplete="off"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
};