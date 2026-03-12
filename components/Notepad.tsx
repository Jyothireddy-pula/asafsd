import React from 'react';
import { RESUME_DATA } from '../constants';

export const Notepad = () => {
  return (
    <div className="h-full w-full bg-white text-black font-mono text-sm overflow-auto p-4 flex flex-col">
      <div className="mb-4">
        <h1 className="text-xl font-bold uppercase underline mb-2">{RESUME_DATA.name}</h1>
        <p>{RESUME_DATA.email} | {RESUME_DATA.phone}</p>
        <p>{RESUME_DATA.location}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-bold border-b border-black mb-2">ABOUT</h2>
        <p className="whitespace-pre-wrap">{RESUME_DATA.about}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-bold border-b border-black mb-2">EDUCATION</h2>
        <p><strong>{RESUME_DATA.education.university}</strong></p>
        <p>{RESUME_DATA.education.degree}</p>
        <p>{RESUME_DATA.education.period} | CGPA: {RESUME_DATA.education.cgpa}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-bold border-b border-black mb-2">EXPERIENCE</h2>
        {RESUME_DATA.experience.map((exp, i) => (
          <div key={i} className="mb-2">
            <p><strong>{exp.role}</strong> - {exp.company}</p>
            <p className="italic text-xs">{exp.period}</p>
            <ul className="list-disc pl-5 mt-1">
              {exp.points.map((pt, j) => <li key={j}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-8 text-center text-xs text-gray-500">
        --- END OF FILE ---
      </div>
    </div>
  );
};
