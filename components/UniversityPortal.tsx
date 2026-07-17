import React, { useState } from 'react';
import { Application, ApplicationStatus, ScholarshipStatus, SubjectGrade, StudentSkill } from '../types';
import { MOCK_UNIVERSITIES } from '../constants';
import { calculateScholarship } from './ScholarshipModal';

interface UniversityPortalProps {
  applications: Application[];
  onLogout: () => void;
  grades: SubjectGrade[];
  skills: StudentSkill[];
  recommendationLetter: string | null;
}

const getStatusBadge = (status: ApplicationStatus) => {
  switch (status) {
    case 'PENDING': return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-black rounded-full uppercase tracking-widest">Pending</span>;
    case 'UNDER_REVIEW': return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-black rounded-full uppercase tracking-widest">Under Review</span>;
    case 'ACCEPTED': return <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black rounded-full uppercase tracking-widest">Accepted</span>;
    case 'REJECTED': return <span className="px-3 py-1 bg-red-100 text-red-700 text-[10px] font-black rounded-full uppercase tracking-widest">Rejected</span>;
  }
};

const getScholarshipBadge = (status: ScholarshipStatus) => {
  switch (status) {
    case 'NOT_APPLIED': return <span className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-black rounded-full uppercase tracking-widest">Not Applied</span>;
    case 'PENDING': return <span className="px-3 py-1 bg-orange-100 text-orange-700 text-[10px] font-black rounded-full uppercase tracking-widest">Pending</span>;
    case 'AWARDED': return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-full uppercase tracking-widest">Awarded</span>;
    case 'NOT_AWARDED': return <span className="px-3 py-1 bg-gray-200 text-gray-600 text-[10px] font-black rounded-full uppercase tracking-widest">Not Awarded</span>;
  }
};

const UniversityPortal: React.FC<UniversityPortalProps> = ({ applications, onLogout, grades, skills, recommendationLetter }) => {
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const averageGpa = grades.reduce((acc, curr) => acc + curr.score, 0) / (grades.length || 1);

  const stats = [
    { label: 'Total Applications', value: applications.length, icon: '📄' },
    { label: 'Accepted', value: applications.filter(a => a.status === 'ACCEPTED').length, icon: '🎉' },
    { label: 'Scholarships', value: applications.filter(a => a.scholarshipStatus === 'AWARDED' || a.scholarshipStatus === 'PENDING').length, icon: '💰' },
  ];

  const handleViewDetails = (app: Application) => {
    setSelectedApp(app);
  };

  const closeDetails = () => {
    setSelectedApp(null);
  };

  // Find university info to calculate exact scholarship dynamically for the modal
  const selectedUniInfo = selectedApp 
    ? MOCK_UNIVERSITIES.find(u => u.id === selectedApp.universityId) 
    : null;

  const scholarshipData = selectedUniInfo 
    ? calculateScholarship(selectedUniInfo, averageGpa, skills.length) 
    : null;

  return (
    <div className="space-y-8 py-4 animate-in slide-in-from-right-8 duration-500">
      <div className="bg-[#1A365D] rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl shadow-[#1A365D]/20">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-4xl font-black font-heading mb-2 tracking-tight">My Application Status</h2>
            <p className="text-blue-200 max-w-lg font-medium">
              Track your university applications and scholarship awards in real-time.
            </p>
          </div>
          <button 
            onClick={onLogout}
            className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl font-bold text-sm transition-all border border-white/10"
          >
            Back to Home
          </button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" /></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex items-center space-x-6">
            <div className="text-4xl">{stat.icon}</div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-4xl font-black text-[#1A365D] tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-10 py-8 border-b border-gray-50 bg-gray-50/30">
          <h3 className="font-black text-2xl text-[#1A365D] tracking-tight">Active Applications</h3>
          <p className="text-sm text-gray-400 font-medium">Detailed status of your submitted profiles.</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-gray-400 bg-white border-b border-gray-50">
                <th className="px-10 py-6 font-bold">University</th>
                <th className="px-10 py-6 font-bold">Applied Date</th>
                <th className="px-10 py-6 font-bold">Admission Status</th>
                <th className="px-10 py-6 font-bold">Scholarship Status</th>
                <th className="px-10 py-6 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-10 py-20 text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="text-5xl opacity-20">📭</div>
                      <p className="text-gray-400 font-medium">No applications submitted yet. Start applying from the Student Hub!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-10 py-8">
                       <div className="font-black text-[#1A365D] text-lg">{app.universityName}</div>
                       <div className="text-[10px] text-gray-400 uppercase font-bold mt-0.5 tracking-wider">App ID: {app.id}</div>
                    </td>
                    <td className="px-10 py-8 text-sm font-medium text-gray-500">
                      {app.appliedDate}
                    </td>
                    <td className="px-10 py-8">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="px-10 py-8">
                      {getScholarshipBadge(app.scholarshipStatus)}
                      {scholarshipData && app.universityId === selectedUniInfo?.id && scholarshipData.qualified && (
                        <div className="text-xs font-bold text-emerald-600 mt-1">
                          {scholarshipData.currency} {scholarshipData.amount.toLocaleString()}/yr
                        </div>
                      )}
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button 
                        onClick={() => handleViewDetails(app)}
                        className="text-xs font-black text-[#1A365D] hover:text-[#2A4A7F] hover:underline uppercase tracking-widest bg-[#1A365D]/5 border border-[#1A365D]/10 px-4 py-2 rounded-xl transition-all"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Details Modal Overlay */}
      {selectedApp && selectedUniInfo && (
        <div className="fixed inset-0 bg-[#1A365D]/40 backdrop-blur-md z-[110] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[40px] shadow-2xl border border-gray-150 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-[#1A365D] p-8 text-white flex justify-between items-center shrink-0">
              <div>
                <span className="text-[10px] font-black text-[#D9F99D] uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full">{selectedUniInfo.tier} • {selectedUniInfo.location}</span>
                <h3 className="text-2xl font-black font-heading tracking-tight mt-2">Application Dossier</h3>
                <p className="text-xs text-blue-200 mt-0.5">Application Reference: {selectedApp.id}</p>
              </div>
              <button 
                onClick={closeDetails}
                className="p-2.5 bg-white/10 hover:bg-white/20 transition-all rounded-full text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
              {/* University Profile */}
              <div className="border bg-slate-50/50 p-6 rounded-3xl border-gray-100">
                <h4 className="font-bold text-[#1A365D] text-lg">{selectedUniInfo.name}</h4>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">{selectedUniInfo.description}</p>
              </div>

              {/* Status & Stages */}
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Comprehensive Admission Process</h5>
                <div className="relative mt-2 pl-4 border-l-2 border-[#1A365D]/20 space-y-6">
                  <div className="relative">
                    <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${selectedApp.status === 'PENDING' || selectedApp.status === 'UNDER_REVIEW' || selectedApp.status === 'ACCEPTED' ? 'bg-[#1A365D]' : 'bg-gray-300'}`} />
                    <div className="ml-2">
                      <h6 className="text-xs font-black text-[#1A365D] uppercase tracking-wide">Stage 1: Document OCR Indexing (Complete)</h6>
                      <p className="text-[11px] text-gray-500 mt-0.5">Your submitted result-slip has been digitized and verified. Academic subject fields and GPA are recorded in the admissions ledger.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${selectedApp.status === 'UNDER_REVIEW' || selectedApp.status === 'ACCEPTED' ? 'bg-[#1A365D]' : 'bg-gray-300'}`} />
                    <div className="ml-2">
                      <h6 className="text-xs font-black text-[#1A365D] uppercase tracking-wide">Stage 2: Faculty Board Evaluation</h6>
                      <p className="text-[11px] text-gray-500 mt-0.5">The Academic Advisory Panel evaluates your high school syllabus matchings against chosen specialty prerequisites.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${selectedApp.status === 'ACCEPTED' ? 'bg-[#1A365D]' : 'bg-gray-300'}`} />
                    <div className="ml-2">
                      <h6 className="text-xs font-black text-[#1A365D] uppercase tracking-wide">Stage 3: Talent & Co-Curricular Rating</h6>
                      <p className="text-[11px] text-gray-500 mt-0.5">Vetting extra-curricular activities, skill endorsements, and recommendation letters to generate your comprehensive matching index.</p>
                    </div>
                  </div>
                  <div className="relative">
                    <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${selectedApp.status === 'ACCEPTED' || selectedApp.status === 'REJECTED' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                    <div className="ml-2">
                      <h6 className="text-xs font-black text-[#1A365D] uppercase tracking-wide">Stage 4: Admission Decision & Scholarship Grant</h6>
                      <p className="text-[11px] text-gray-500 mt-0.5">Final admissions council ruling, creating an official offer letter along with qualifying merit-based tuition discounts.</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#D9F99D]/10 rounded-2xl border border-[#D9F99D]/30 text-xs font-medium text-[#1A365D] leading-relaxed">
                  <strong>Current Status:</strong> {selectedApp.status === 'PENDING' && "Your academic record is queued. Admissions officers are currently indexing the OCR result-slip values."}
                  {selectedApp.status === 'UNDER_REVIEW' && "Our academic board is scrutinizing course syllabus alignments. Co-curricular coefficients are being scored."}
                  {selectedApp.status === 'ACCEPTED' && "Congratulations! Admissions board approved your scholarship & credential packet. Welcome to your campus!"}
                  {selectedApp.status === 'REJECTED' && "The university board was extremely impressed, but unfortunately couldn't offer admission this semester due to highly competitive standards."}
                </div>
              </div>

              {/* Verified Documents Checklist */}
              <div className="space-y-3">
                <h5 className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Verified Dossier Documents</h5>
                {grades.length === 0 && !recommendationLetter && skills.length === 0 ? (
                  <p className="text-xs text-gray-400 font-medium italic bg-slate-50 p-4 rounded-2xl text-center">No verified documents present in this application package.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {grades.length > 0 && (
                      <div className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between text-xs font-semibold text-gray-700 bg-white">
                        <span>Verified Result Slip</span>
                        <span className="text-emerald-500 font-bold bg-emerald-100 px-2.5 py-0.5 rounded-full text-[9px]">COMPLETED</span>
                      </div>
                    )}
                    {recommendationLetter && (
                      <div className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between text-xs font-semibold text-gray-700 bg-white">
                        <span>Recommendation Letter</span>
                        <span className="text-emerald-500 font-bold bg-emerald-100 px-2.5 py-0.5 rounded-full text-[9px]">ATTACHED</span>
                      </div>
                    )}
                    {skills.length > 0 && (
                      <div className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between text-xs font-semibold text-gray-700 bg-white">
                        <span>Extra-Curricular Achievements</span>
                        <span className="text-blue-500 font-bold bg-blue-100 px-2.5 py-0.5 rounded-full text-[9px]">{skills.length} VERIFIED</span>
                      </div>
                    )}
                    {grades.length > 0 && (
                      <div className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between text-xs font-semibold text-gray-700 bg-white">
                        <span>Academic GPA Rank</span>
                        <span className="text-purple-600 font-bold bg-purple-100 px-2.5 py-0.5 rounded-full text-[9px]">GPA {averageGpa.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Exact Scholarship Details */}
              {scholarshipData && scholarshipData.qualified && (
                <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-black text-emerald-800 uppercase tracking-widest bg-emerald-100 px-2.5 py-0.5 rounded-full">Scholarship Confirmed</span>
                      <h4 className="font-bold text-emerald-900 mt-2 text-md">Merit Tuition Grant Award</h4>
                      <p className="text-xs text-emerald-700 mt-1 font-medium">Coverage ratio: {scholarshipData.percent}% of annual core tuition costs</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-emerald-800 uppercase">Yearly Grant</p>
                      <p className="text-xl font-black text-emerald-700 font-mono mt-0.5">
                        {scholarshipData.currency === 'KES' ? 'KES' : '$'} {scholarshipData.amount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            <div className="bg-gray-50 p-6 border-t border-gray-100 flex justify-end shrink-0">
              <button 
                onClick={closeDetails}
                className="bg-[#1A365D] text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider hover:bg-[#2A4A7F] transition-all"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UniversityPortal;
