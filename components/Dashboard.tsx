
import React, { useState } from 'react';
import { SubjectGrade, StudentSkill } from '../types';

interface DashboardProps {
  grades: SubjectGrade[];
  skills: StudentSkill[];
  recommendationLetter: string | null;
  onGradesChange: (grades: SubjectGrade[]) => void;
  onSkillsChange: (skills: StudentSkill[]) => void;
  onLetterChange: (letter: string | null) => void;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  grades, 
  skills, 
  recommendationLetter,
  onGradesChange, 
  onSkillsChange, 
  onLetterChange,
  onReset 
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const averageGpa = grades.length > 0 
    ? (grades.reduce((acc, curr) => acc + curr.score, 0) / grades.length).toFixed(2)
    : '0.00';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      onLetterChange(file.name);
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col bg-[#1A365D] text-white p-8 rounded-[40px] shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-blue-300 text-[10px] font-black uppercase tracking-widest mb-1">Academic Profile</p>
          <div className="flex items-baseline space-x-2">
             <h2 className="text-6xl font-black font-heading text-[#D9F99D] tracking-tighter">{averageGpa}</h2>
             <span className="text-xs uppercase font-bold opacity-60">GPA Index</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-black uppercase">
            <span className="bg-blue-800/50 border border-blue-700/50 px-3 py-1.5 rounded-xl">{grades.length} Subjects</span>
            <span className="bg-blue-800/50 border border-blue-700/50 px-3 py-1.5 rounded-xl">{recommendationLetter ? '1 Letter' : 'No Letter'}</span>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-blue-800/50 relative z-10 flex justify-between items-center">
            <button 
              onClick={onReset}
              className="text-[10px] font-black text-blue-300 hover:text-white uppercase tracking-widest transition-colors flex items-center space-x-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              <span>Full Reset</span>
            </button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>
        </div>
      </div>

      {/* Grades Section - Read Only for Honesty */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-black text-[#1A365D] uppercase text-xs tracking-widest">Transcript Record</h3>
          <div className="flex items-center space-x-1">
             <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
             <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Verified OCR</span>
          </div>
        </div>
        <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto custom-scrollbar">
          {grades.map((item) => (
            <div key={item.id} className="px-8 py-5 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-700 text-sm truncate uppercase tracking-tight">{item.subject}</h4>
              </div>
              <div className="flex space-x-6 text-center shrink-0">
                <div className="w-10">
                  <p className="text-[8px] text-gray-400 mb-0.5 font-black uppercase">Grade</p>
                  <p className="text-xs font-black text-[#1A365D]">{item.grade}</p>
                </div>
                <div className="w-10">
                  <p className="text-[8px] text-gray-400 mb-0.5 font-black uppercase">Score</p>
                  <p className="text-xs font-black text-[#1A365D]">{item.score.toFixed(1)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 bg-gray-50/30 border-t border-gray-50">
           <button 
             onClick={onReset}
             className="w-full py-4 bg-white border border-dashed border-gray-300 rounded-2xl text-[10px] font-black text-gray-400 hover:text-[#1A365D] hover:border-[#1A365D] uppercase tracking-widest transition-all hover:bg-gray-50 flex flex-col items-center"
           >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
             </svg>
             Not accurate? Re-upload Slip
           </button>
        </div>
      </div>

      {/* Recommendation Letter Section */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 bg-gray-50/50 border-b border-gray-100">
          <h3 className="font-black text-[#1A365D] uppercase text-xs tracking-widest">Recommendation Letter</h3>
        </div>
        <div className="p-8">
          <p className="text-xs text-gray-400 font-medium mb-6 leading-relaxed">
            Upload an official letter from a teacher or mentor to significantly boost your admission probability. <span className="text-[#1A365D] font-black">(Optional)</span>
          </p>
          
          {recommendationLetter ? (
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#1A365D] rounded-xl flex items-center justify-center text-[#D9F99D] text-xl">📄</div>
                <div>
                  <p className="text-sm font-black text-[#1A365D] truncate max-w-[150px]">{recommendationLetter}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Ready for Application</p>
                </div>
              </div>
              <button 
                onClick={() => onLetterChange(null)}
                className="text-red-400 hover:text-red-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="relative">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                disabled={isUploading}
              />
              <div className={`border-2 border-dashed border-gray-200 rounded-3xl p-10 text-center transition-all ${isUploading ? 'bg-gray-50' : 'hover:border-[#1A365D] hover:bg-gray-50/50'}`}>
                {isUploading ? (
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 border-4 border-[#1A365D]/20 border-t-[#1A365D] rounded-full animate-spin mb-4" />
                    <p className="text-[10px] font-black text-[#1A365D] uppercase tracking-widest">Uploading Letter...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="text-4xl mb-4 opacity-20">📤</div>
                    <p className="text-xs font-black text-[#1A365D] uppercase tracking-widest mb-1">Click to Upload</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">PDF or DOCX (Max 5MB)</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
