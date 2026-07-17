
import React, { useMemo, useState } from 'react';
import { SubjectGrade, StudentSkill, University, Application } from '../types';
import UniversityCard from './UniversityCard';
import { MOCK_UNIVERSITIES } from '../constants';
import ScholarshipModal from './ScholarshipModal';

interface RecommendationHubProps {
  grades: SubjectGrade[];
  skills: StudentSkill[];
  onViewAll: () => void;
  onApply: (uni: University) => void;
  applications: Application[];
  onApplyScholarship: (uniId: string, amount: number, currency: string) => void;
}

const RecommendationHub: React.FC<RecommendationHubProps> = ({ grades, skills, onViewAll, onApply, applications, onApplyScholarship }) => {
  const [isScholarshipOpen, setIsScholarshipOpen] = useState(false);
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

  const mixedUnis = useMemo(() => {
    const localUnis = sortedUnis.filter(u => u.location.toLowerCase().includes('kenya'));
    const internationalUnis = sortedUnis.filter(u => !u.location.toLowerCase().includes('kenya'));
    
    const list: University[] = [];
    const maxItems = 6;
    const half = Math.floor(maxItems / 2);
    for (let i = 0; i < half; i++) {
      if (localUnis[i]) list.push(localUnis[i]);
      if (internationalUnis[i]) list.push(internationalUnis[i]);
    }
    // Fill up if needed
    let localIdx = half;
    let intIdx = half;
    while (list.length < maxItems && (localIdx < localUnis.length || intIdx < internationalUnis.length)) {
      if (localIdx < localUnis.length) {
        list.push(localUnis[localIdx]);
        localIdx++;
      }
      if (list.length < maxItems && intIdx < internationalUnis.length) {
        list.push(internationalUnis[intIdx]);
        intIdx++;
      }
    }
    return list;
  }, [sortedUnis]);

  // Logic to find subject mismatches based on top university specialties
  const alignmentWarnings = useMemo(() => {
    const warnings: string[] = [];
    const subjects = grades.map(g => g.subject.toLowerCase());
    
    // Simple heuristic for common high-requirement fields
    const hasMath = subjects.some(s => s.includes('math'));
    const hasScience = subjects.some(s => s.includes('physic') || s.includes('chemist') || s.includes('biolog'));
    const hasPhysics = subjects.some(s => s.includes('physic'));

    // Check against Top University specialties
    const bestMatches = sortedUnis.slice(0, 3);
    
    bestMatches.forEach(uni => {
      if (uni.specialties.includes('Engineering') && !hasPhysics) {
        warnings.push(`Mismatch: ${uni.name} Engineering usually requires Physics, which wasn't detected in your slip.`);
      }
      if (uni.specialties.includes('Medicine') && !hasScience) {
        warnings.push(`Warning: ${uni.name} Medicine programs require strong Science grades (Chemistry/Biology).`);
      }
      if (uni.specialties.includes('STEM') && !hasMath) {
        warnings.push(`Requirement Alert: STEM fields at ${uni.name} typically require advanced Mathematics.`);
      }
    });

    return [...new Set(warnings)]; // Unique warnings
  }, [grades, sortedUnis]);

  return (
    <div className="space-y-6 h-full">
      {/* Scholarship Radar - MOVED TO TOP */}
      <div className="bg-[#1A365D] p-8 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-[#1A365D]/20 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-[#D9F99D]/10 px-3 py-1 rounded-full mb-3">
             <span className="w-2 h-2 bg-[#D9F99D] rounded-full animate-pulse"></span>
             <span className="text-[10px] font-black text-[#D9F99D] uppercase tracking-widest">Priority Alert</span>
          </div>
          <h4 className="font-bold text-2xl text-[#D9F99D] mb-1 tracking-tight">Scholarship Radar Active</h4>
          <p className="text-blue-100 text-sm max-w-md">Your profile qualifies for merit-based local and international scholarships. Click View Funds to see coverage and grant amounts.</p>
        </div>
        <button 
          onClick={() => setIsScholarshipOpen(true)}
          className="whitespace-nowrap bg-[#D9F99D] text-[#1A365D] px-8 py-4 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#D9F99D]/20"
        >
          VIEW FUNDS
        </button>
      </div>

      {/* Alignment Notifications */}
      {alignmentWarnings.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 p-6 rounded-[32px] space-y-3 animate-in slide-in-from-left-4 duration-500">
          <div className="flex items-center space-x-2 text-orange-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <h5 className="font-black text-xs uppercase tracking-widest">Alignment Notification</h5>
          </div>
          <ul className="space-y-2">
            {alignmentWarnings.map((warn, i) => (
              <li key={i} className="text-sm text-orange-700 font-medium leading-relaxed">
                • {warn}
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-orange-600 italic">Suggestion: Consult the AI Counselor on the right for elective recommendations.</p>
        </div>
      )}

      {/* University Match Column */}
      <div className="space-y-6">
        <div className="flex items-end justify-between px-2">
          <div>
            <h3 className="text-3xl font-black text-[#1A365D] font-heading tracking-tight leading-none mb-1">Match Feed</h3>
            <p className="text-sm text-gray-400 font-medium">Ranked by your acceptance probability</p>
          </div>
          <button 
            onClick={onViewAll}
            className="text-xs font-black text-[#1A365D] hover:text-white flex items-center space-x-2 group px-5 py-2.5 rounded-2xl bg-white border border-gray-100 transition-all hover:bg-[#1A365D] hover:border-[#1A365D] shadow-sm"
          >
            <span>VIEW ALL</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mixedUnis.map((uni) => (
            <UniversityCard 
              key={uni.id} 
              uni={uni} 
              studentGpa={averageGpa} 
              studentSkillsCount={skills.length} 
              onApply={onApply}
            />
          ))}
        </div>
      </div>

      <ScholarshipModal 
        isOpen={isScholarshipOpen} 
        onClose={() => setIsScholarshipOpen(false)} 
        grades={grades} 
        skills={skills} 
        applications={applications}
        onApplyScholarship={onApplyScholarship}
      />
    </div>
  );
};

export default RecommendationHub;
