
import React from 'react';
import { MOCK_UNIVERSITIES } from '../constants';
import UniversityCard from './UniversityCard';

interface UniversityMatcherProps {
  averageGpa: number;
}

const UniversityMatcher: React.FC<UniversityMatcherProps> = ({ averageGpa }) => {
  const getMatches = () => {
    return MOCK_UNIVERSITIES.map(uni => {
      let fit: 'Excellent' | 'Competitive' | 'Safety' = 'Safety';
      if (averageGpa >= uni.minGpa + 0.2) fit = 'Excellent';
      else if (averageGpa >= uni.minGpa) fit = 'Competitive';
      else fit = 'Safety';
      
      return { ...uni, fit };
    }).sort((a, b) => b.minGpa - a.minGpa);
  };

  const matches = getMatches();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-[#1A365D] font-heading">Recommended Universities</h3>
        <p className="text-sm text-gray-500">Based on your GPA of <span className="font-bold text-[#1A365D]">{averageGpa.toFixed(2)}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {matches.map((uni) => (
          <UniversityCard 
            key={uni.id} 
            uni={uni} 
            studentGpa={averageGpa} 
            studentSkillsCount={0} 
            showApply={false} 
            showProbability={true} 
          />
        ))}
      </div>
    </div>
  );
};

export default UniversityMatcher;
