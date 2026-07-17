
import React, { useState } from 'react';
import { University, SubjectGrade, StudentSkill } from '../types';

interface ApplicationFormProps {
  university: University;
  studentGrades: SubjectGrade[];
  studentSkills: StudentSkill[];
  recommendationLetter: string | null;
  onBack: () => void;
  onSuccess: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ 
  university, 
  studentGrades, 
  studentSkills, 
  recommendationLetter,
  onBack,
  onSuccess 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    statement: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 2000);
  };

  const averageGpa = studentGrades.length > 0 
    ? (studentGrades.reduce((acc, curr) => acc + curr.score, 0) / studentGrades.length).toFixed(2)
    : '0.00';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-[#1A365D] mb-8 transition-colors group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to Dashboard
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-[#1A365D] p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <span className="px-3 py-1 bg-[#D9F99D] text-[#1A365D] text-[10px] font-black rounded-full uppercase tracking-widest mb-4 inline-block">
              Official Application
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Apply to {university.name}</h1>
            <p className="text-blue-100/80 max-w-xl">
              Your academic profile has been pre-verified by UniAid. Complete the final details below to submit your application.
            </p>
          </div>
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#D9F99D]/10 rounded-full -ml-20 -mb-20 blur-2xl"></div>
        </div>

        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Pre-filled Data */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Verified Academic Data</h3>
              <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Verified GPA</span>
                  <span className="text-2xl font-black text-[#1A365D]">{averageGpa}</span>
                </div>
                <div className="space-y-2">
                  {studentGrades.slice(0, 3).map((g, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="text-gray-500">{g.subject}</span>
                      <span className="font-bold text-[#1A365D]">{g.grade}</span>
                    </div>
                  ))}
                  {studentGrades.length > 3 && (
                    <p className="text-[10px] text-gray-400 text-center pt-2">+{studentGrades.length - 3} more subjects included</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Supporting Documents</h3>
              <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${recommendationLetter ? 'bg-[#1A365D] text-[#D9F99D]' : 'bg-gray-200 text-gray-400'}`}>
                    {recommendationLetter ? '📄' : '❓'}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#1A365D] uppercase tracking-tight">
                      {recommendationLetter ? 'Recommendation Letter' : 'No Letter Attached'}
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      {recommendationLetter ? 'Verified Document' : 'Optional Step'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 ml-1">First Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 ml-1">Last Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all"
                  placeholder="john.doe@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-1">Personal Statement (Optional)</label>
                <textarea 
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all resize-none"
                  placeholder="Tell the admissions committee why you're a great fit..."
                  value={formData.statement}
                  onChange={(e) => setFormData({...formData, statement: e.target.value})}
                />
              </div>

              <div className="pt-4">
                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center space-x-3 ${
                    isSubmitting 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-[#D9F99D] text-[#1A365D] hover:scale-[1.02] active:scale-95 shadow-xl shadow-[#D9F99D]/20'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Official Application</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-gray-400 mt-4">
                  By submitting, you agree to share your verified academic transcript and talent profile with {university.name}.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;
