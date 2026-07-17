
import React from 'react';
import { University, UniTier } from '../types';

interface UniversityCardProps {
  uni: University;
  studentGpa: number;
  studentSkillsCount: number;
  showApply?: boolean;
  showProbability?: boolean;
  onApply?: (uni: University) => void;
}

const getTierBadge = (tier: UniTier) => {
  switch (tier) {
    case 'PRESTIGIOUS': return <span className="px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-bold rounded uppercase tracking-wider">Top Tier</span>;
    case 'STATE': return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider">State University</span>;
    case 'TECHNICAL': return <span className="px-2 py-1 bg-orange-100 text-orange-700 text-[10px] font-bold rounded uppercase tracking-wider">Technical</span>;
    case 'VOCATIONAL': return <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider">Vocational</span>;
  }
};

const UniversityCard: React.FC<UniversityCardProps> = ({ 
  uni, 
  studentGpa, 
  studentSkillsCount, 
  showApply = true,
  showProbability = true,
  onApply
}) => {
  // Simple probability logic
  const gpaFactor = Math.min(1.1, studentGpa / uni.minGpa);
  const skillsFactor = Math.min(1.2, 1 + (studentSkillsCount * 0.05));
  let probability = Math.round(gpaFactor * skillsFactor * 85);
  if (probability > 99) probability = 99;
  if (studentGpa < uni.minGpa - 0.5) probability = Math.round(probability * 0.3);

  const getProbColor = (p: number) => {
    if (p > 80) return 'text-green-500';
    if (p > 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col space-y-2">
          {getTierBadge(uni.tier)}
          <h4 className="text-lg font-bold text-[#1A365D] group-hover:text-[#2A4A7F] transition-colors">{uni.name}</h4>
        </div>
        {showProbability && (
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Match Probability</p>
            <p className={`text-xl font-black ${getProbColor(probability)}`}>{probability}%</p>
          </div>
        )}
      </div>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">{uni.description}</p>
      
      <div className="mb-4">
        <p className="text-[10px] uppercase font-bold text-gray-400 mb-2 tracking-widest">Requirements</p>
        <div className="flex items-center space-x-2 text-xs font-medium text-gray-600">
          <span>Min GPA: <span className="text-[#1A365D]">{uni.minGpa}</span></span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>Focus: <span className="text-[#1A365D]">{uni.specialties[0]}</span></span>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
        <span className="text-xs text-gray-400 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 text-[#1A365D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {uni.location}
        </span>
        {showApply && (
          <button 
            onClick={() => onApply ? onApply(uni) : alert(`Redirecting to ${uni.name} admission portal...`)}
            className="text-sm font-bold text-[#1A365D] hover:text-[#D9F99D] hover:bg-[#1A365D] px-4 py-2 rounded-xl transition-all border border-gray-100"
          >
            Apply
          </button>
        )}
      </div>
    </div>
  );
};

export default UniversityCard;
