
import React from 'react';
import { SubjectGrade, StudentSkill, University } from '../types';
import UniversityCard from './UniversityCard';
import { MOCK_UNIVERSITIES } from '../constants';

interface AllUniversitiesProps {
  grades: SubjectGrade[];
  skills: StudentSkill[];
  onBack: () => void;
  onApply: (uni: University) => void;
}

const AllUniversities: React.FC<AllUniversitiesProps> = ({ grades, skills, onBack, onApply }) => {
  const averageGpa = grades.reduce((acc, curr) => acc + curr.score, 0) / (grades.length || 1);

  // Acceptance probability calculation helper (matching UniversityCard logic for sorting)
  const calculateProb = (uni: any) => {
    const gpaFactor = Math.min(1.1, averageGpa / uni.minGpa);
    const skillsFactor = Math.min(1.2, 1 + (skills.length * 0.05));
    let probability = Math.round(gpaFactor * skillsFactor * 85);
    if (probability > 99) probability = 99;
    if (averageGpa < uni.minGpa - 0.5) probability = Math.round(probability * 0.3);
    return probability;
  };

  const sortedUnis = [...MOCK_UNIVERSITIES].sort((a, b) => calculateProb(b) - calculateProb(a));

  return (
    <div className="space-y-10 py-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-[#1A365D] hover:bg-gray-50 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 className="text-4xl font-black text-[#1A365D] font-heading tracking-tight">All Possibilities</h2>
            <p className="text-gray-500 font-medium">Ranked by your acceptance probability</p>
          </div>
        </div>
        
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-gray-50">
          <div className="px-6 py-2 border-r border-gray-100">
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Average GPA</span>
             <span className="text-xl font-black text-[#1A365D]">{averageGpa.toFixed(2)}</span>
          </div>
          <div className="px-6 py-2">
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Skill Points</span>
             <span className="text-xl font-black text-[#1A365D]">{skills.length * 10}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedUnis.map((uni) => (
          <UniversityCard 
            key={uni.id} 
            uni={uni} 
            studentGpa={averageGpa} 
            studentSkillsCount={skills.length} 
            onApply={onApply}
          />
        ))}
      </div>

      <div className="bg-[#1A365D] rounded-[40px] p-12 text-center space-y-6 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="text-3xl font-black mb-4 tracking-tight">Don't see your dream school?</h3>
          <p className="text-blue-100 max-w-xl mx-auto mb-8">Our network is expanding daily. Join our newsletter to get notified when new partner institutions join the UniAid network.</p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input type="email" placeholder="Enter your email" className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#D9F99D]/50" />
            <button className="bg-[#D9F99D] text-[#1A365D] px-8 py-4 rounded-2xl font-black text-sm">NOTIFY ME</button>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 translate-x-1/4 translate-y-1/4 scale-150">
           <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" /></svg>
        </div>
      </div>
    </div>
  );
};

export default AllUniversities;
