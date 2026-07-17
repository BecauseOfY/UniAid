import React from 'react';
import { SubjectGrade, StudentSkill, Application } from '../types';
import { MOCK_UNIVERSITIES } from '../constants';

interface ScholarshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  grades: SubjectGrade[];
  skills: StudentSkill[];
  applications: Application[];
  onApplyScholarship: (uniId: string, amount: number, currency: string) => void;
}

export const calculateScholarship = (
  uni: any,
  gpa: number,
  skillsCount: number
) => {
  // Define base tuition based on university tier and location
  const isKenyan = uni.location.toLowerCase().includes('kenya');
  let baseTuition = 0;
  let currency = 'USD';

  if (isKenyan) {
    currency = 'KES';
    if (uni.tier === 'PRESTIGIOUS' || uni.name.includes('Strathmore') || uni.name.includes('USIU')) {
      baseTuition = 650000; // Strathmore / USIU-Africa approx annual tuition KES
    } else {
      baseTuition = 220000; // UON, JKUAT, KU public approx tuition per year KES
    }
  } else {
    if (uni.tier === 'PRESTIGIOUS') {
      baseTuition = 62000; // Ivy/Oxford approx annual tuition USD
    } else if (uni.tier === 'TECHNICAL') {
      baseTuition = 36000; // ETH, Imperial approx annual tuition USD
    } else {
      baseTuition = 28000; // State/Other approx annual tuition USD
    }
  }

  // Calculate scholarship eligibility percentage
  let meritPercent = 0;
  if (gpa >= 3.8) {
    meritPercent = 85;
  } else if (gpa >= 3.5) {
    meritPercent = 60;
  } else if (gpa >= 3.0) {
    meritPercent = 40;
  } else if (gpa >= 2.5) {
    meritPercent = 20;
  } else if (gpa >= 2.0 && isKenyan) {
    meritPercent = 10; // More flexibility for Kenyan local entry
  }

  // Talent & skills booster
  const skillBoosterPercent = Math.min(20, skillsCount * 5);
  let totalPercent = meritPercent > 0 ? meritPercent + skillBoosterPercent : 0;
  if (totalPercent > 100) totalPercent = 100;

  // Let's verify GPA requirement for the university
  const satisfiesGpa = gpa >= uni.minGpa - 0.3; // Allow narrow margin with extra skills review
  if (!satisfiesGpa) {
    totalPercent = 0;
  }

  const amount = Math.round((baseTuition * totalPercent) / 100);
  const remainingTuition = baseTuition - amount;

  return {
    baseTuition,
    currency,
    percent: totalPercent,
    amount,
    remainingTuition,
    qualified: totalPercent > 0,
    isKenyan,
  };
};

const ScholarshipModal: React.FC<ScholarshipModalProps> = ({
  isOpen,
  onClose,
  grades,
  skills,
  applications,
  onApplyScholarship,
}) => {
  if (!isOpen) return null;

  const averageGpa = grades.reduce((acc, curr) => acc + curr.score, 0) / (grades.length || 1);

  const scholarshipData = MOCK_UNIVERSITIES.map((uni) => {
    const calc = calculateScholarship(uni, averageGpa, skills.length);
    return {
      uni,
      ...calc,
    };
  });

  const qualifiedList = scholarshipData.filter((item) => item.qualified);
  const nonQualifiedList = scholarshipData.filter((item) => !item.qualified);

  const formatAmount = (val: number, currency: string) => {
    if (currency === 'KES') {
      return `KES ${val.toLocaleString()}`;
    }
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="fixed inset-0 bg-[#1A365D]/40 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#1A365D] p-8 text-white flex justify-between items-center shrink-0">
          <div>
            <div className="inline-flex items-center space-x-2 bg-[#D9F99D]/10 px-3 py-1 rounded-full mb-2">
              <span className="w-2 h-2 bg-[#D9F99D] rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-[#D9F99D] uppercase tracking-widest">UniAid Funds Analyzer</span>
            </div>
            <h3 className="text-3xl font-black font-heading tracking-tight">Your Scholarship Board</h3>
            <p className="text-blue-200 text-sm mt-1">Based on GPA of <span className="text-[#D9F99D] font-bold">{averageGpa.toFixed(2)}</span> & {skills.length} verified extracurricular skills.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-white/10 hover:bg-white/20 transition-all rounded-full text-white font-bold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          
          {/* Summary Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-[24px] border border-gray-100 text-center">
              <span className="text-xs font-black text-gray-400 uppercase tracking-wider">Eligible Offers</span>
              <p className="text-4xl font-black text-[#1A365D] mt-2">{qualifiedList.length}</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-[24px] border border-emerald-100 text-center">
              <span className="text-xs font-black text-emerald-800 uppercase tracking-wider">Max Potential (Int)</span>
              <p className="text-4xl font-black text-emerald-700 mt-2">
                {formatAmount(Math.max(...scholarshipData.filter(i => !i.isKenyan).map(i => i.amount), 0), 'USD')}
              </p>
            </div>
            <div className="bg-[#D9F99D]/20 p-6 rounded-[24px] border border-[#D9F99D]/40 text-center">
              <span className="text-xs font-black text-[#1A365D] uppercase tracking-wider">Max Potential (Local)</span>
              <p className="text-4xl font-black text-[#1A365D] mt-2">
                {formatAmount(Math.max(...scholarshipData.filter(i => i.isKenyan).map(i => i.amount), 0), 'KES')}
              </p>
            </div>
          </div>

          {/* Qualified Scholarships */}
          <div>
            <h4 className="text-xl font-black text-[#1A365D] font-heading mb-4 flex items-center gap-2">
              <span className="w-3 h-3 bg-emerald-500 rounded-full inline-block"></span>
              Qualifying Scholarship Grants
            </h4>
            
            {qualifiedList.length === 0 ? (
              <p className="text-gray-400 text-sm italic bg-gray-50 p-6 rounded-2xl border border-gray-150">Ensure you upload a complete result slip with good scores to qualify for merit scholarships.</p>
            ) : (
              <div className="space-y-4">
                {qualifiedList.map(({ uni, baseTuition, currency, percent, amount, remainingTuition, isKenyan }) => (
                  <div key={uni.id} className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-[28px] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{uni.location}</span>
                        {isKenyan ? (
                          <span className="bg-[#D9F99D] text-[#1A365D] px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase">Local Kenyan</span>
                        ) : (
                          <span className="bg-[#1A365D]/10 text-[#1A365D] px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase">International</span>
                        )}
                        <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase">{percent}% Covered</span>
                      </div>
                      <h5 className="font-bold text-lg text-[#1A365D]">{uni.name} {isKenyan ? 'Merit Grant' : 'Global Scholar Award'}</h5>
                      <p className="text-xs text-gray-500 mt-1">Normal Tuition: {formatAmount(baseTuition, currency)}/year • Remainder for student: {formatAmount(remainingTuition, currency)}/year</p>
                    </div>
                    <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-6 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 min-w-[240px] justify-end">
                      <div className="text-center md:text-right flex flex-col justify-center items-center md:items-end">
                        <span className="text-xs font-black text-emerald-800 uppercase tracking-wider">Award Value</span>
                        <span className="text-2xl font-black text-emerald-600 font-mono mt-0.5">{formatAmount(amount, currency)}</span>
                        <span className="text-[10px] text-gray-400 italic">Per Academic Year</span>
                      </div>
                      
                      <div className="w-full sm:w-auto">
                        {(() => {
                          const app = applications?.find(a => a.universityId === uni.id);
                          if (app && app.scholarshipStatus !== 'NOT_APPLIED') {
                            if (app.scholarshipStatus === 'AWARDED') {
                              return (
                                <span className="block text-center px-4 py-3 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded-xl uppercase tracking-wider whitespace-nowrap border border-emerald-200">
                                  ✓ Awarded
                                </span>
                              );
                            } else if (app.scholarshipStatus === 'PENDING') {
                              return (
                                <div className="text-center">
                                  <span className="block px-4 py-3 bg-yellow-100 text-yellow-800 text-[10px] font-black rounded-xl uppercase tracking-wider whitespace-nowrap border border-yellow-200">
                                    ⏳ Applied (Pending)
                                  </span>
                                </div>
                              );
                            } else if (app.scholarshipStatus === 'NOT_AWARDED') {
                              return (
                                <span className="block text-center px-4 py-3 bg-gray-100 text-gray-500 text-[10px] font-black rounded-xl uppercase tracking-wider whitespace-nowrap font-bold">
                                  Not Awarded
                                </span>
                              );
                            }
                          }
                          return (
                            <button
                              onClick={() => {
                                onApplyScholarship(uni.id, amount, currency);
                              }}
                              className="w-full sm:w-auto bg-[#1A365D] hover:bg-[#2A4A7F] text-white text-[10px] font-black px-5 py-3 rounded-xl uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#1A365D]/15 cursor-pointer"
                            >
                              Apply Now
                            </button>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Non-Qualified / Target Scholarships */}
          {nonQualifiedList.length > 0 && (
            <div>
              <h4 className="text-xl font-black text-[#1A365D] font-heading mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-gray-400 rounded-full inline-block"></span>
                Target Universities (GPA Boost Required)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {nonQualifiedList.slice(0, 4).map(({ uni, isKenyan }) => (
                  <div key={uni.id} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{uni.location}</p>
                      <h6 className="font-bold text-sm text-[#1A365D] line-clamp-1 mt-0.5">{uni.name}</h6>
                      <p className="text-xs text-orange-600 mt-0.5 font-semibold">Needs min gpa of {uni.minGpa}</p>
                    </div>
                    <span className="text-[10px] bg-gray-200 text-gray-500 font-bold px-2 py-1 rounded-lg uppercase whitespace-nowrap">Locked</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 text-center sm:text-left">
          <p className="text-xs text-gray-500 max-w-lg leading-relaxed font-medium">UniAid Scholarship Board computes tuition grants dynamically under standard institutional aid parameters combined with academic achievements (OCR-extracted scores) and talent coefficients.</p>
          <button 
            onClick={onClose}
            className="bg-[#1A365D] hover:bg-[#2A4A7F] text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all"
          >
            Acknowledge
          </button>
        </div>

      </div>
    </div>
  );
};

export default ScholarshipModal;
