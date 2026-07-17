
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, GraduationCap, Zap, Target, Rocket, Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SubjectGrade, StudentSkill, University, Application, User } from './types';
import GradeScanner from './components/GradeScanner';
import Dashboard from './components/Dashboard';
import RecommendationHub from './components/RecommendationHub';
import UniversityPortal from './components/UniversityPortal';
import UniversityCard from './components/UniversityCard';
import PartnerLogin from './components/PartnerLogin';
import AllUniversities from './components/AllUniversities';
import CareerCounselor from './components/CareerCounselor';
import ApplicationForm from './components/ApplicationForm';
import Auth from './components/Auth';
import { MOCK_UNIVERSITIES } from './constants';

export type AppView = 'LANDING' | 'STUDENT_HUB' | 'UNIVERSITY_PORTAL' | 'HOW_IT_WORKS' | 'PARTNERS' | 'ALL_RECOMMENDATIONS' | 'PARTNER_LOGIN' | 'APPLY' | 'AUTH';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('LANDING');
  const [grades, setGrades] = useState<SubjectGrade[]>([]);
  const [skills, setSkills] = useState<StudentSkill[]>([]);
  const [recommendationLetter, setRecommendationLetter] = useState<string | null>(null);
  const [selectedUni, setSelectedUni] = useState<University | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [showAllUnisLanding, setShowAllUnisLanding] = useState(false);
  
  const handleScanComplete = (extractedGrades: SubjectGrade[]) => {
    setGrades(extractedGrades);
    if (!user) {
      setAuthMessage('Your result slip has been successfully analyzed! You have to sign in or sign up to proceed.');
      setAuthMode('signup');
      navigateTo('AUTH');
    } else {
      setCurrentView('STUDENT_HUB');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApply = (uni: University) => {
    setSelectedUni(uni);
    setCurrentView('APPLY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyScholarship = (uniId: string, amount: number, currency: string) => {
    const uni = MOCK_UNIVERSITIES.find(u => u.id === uniId);
    if (!uni) return;

    const existingIndex = applications.findIndex(app => app.universityId === uniId);
    if (existingIndex > -1) {
      const updated = [...applications];
      updated[existingIndex] = {
        ...updated[existingIndex],
        scholarshipStatus: 'PENDING',
        scholarshipAmount: `${currency} ${amount.toLocaleString()}/yr`
      };
      setApplications(updated);
      alert(`Scholarship application submitted for ${uni.name}! Status is now Pending Evaluation.`);
    } else {
      const newApp: Application = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        universityId: uniId,
        universityName: uni.name,
        appliedDate: new Date().toLocaleDateString(),
        status: 'PENDING',
        scholarshipStatus: 'PENDING',
        scholarshipAmount: `${currency} ${amount.toLocaleString()}/yr`
      };
      setApplications([...applications, newApp]);
      alert(`Admission & Scholarship application submitted for ${uni.name}!`);
    }
  };

  const handleReset = () => {
    setGrades([]);
    setSkills([]);
    setRecommendationLetter(null);
    setCurrentView('LANDING');
  };

  const averageGpa = grades.length > 0 
    ? grades.reduce((acc, curr) => acc + curr.score, 0) / grades.length 
    : 0;

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPartnerView = currentView === 'UNIVERSITY_PORTAL' || currentView === 'PARTNER_LOGIN';

  const renderContent = () => {
    switch (currentView) {
      case 'LANDING':
        return (
          <div className="flex flex-col space-y-32 py-12">
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center space-y-16 relative">
              <div className="absolute top-0 -z-10 w-full h-full overflow-hidden opacity-20">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D9F99D] rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1A365D] rounded-full blur-[120px] animate-pulse delay-1000" />
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center space-y-6 max-w-4xl px-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center space-x-2 px-4 py-1.5 bg-[#1A365D]/5 border border-[#1A365D]/10 rounded-full text-[#1A365D] text-xs font-black uppercase tracking-widest mb-4"
                >
                  <Zap className="w-3 h-3 fill-current" />
                  <span>Next-Gen Admissions Intelligence</span>
                </motion.div>
                
                <h1 className="text-5xl md:text-8xl font-black text-[#1A365D] font-heading leading-tight tracking-tighter">
                  Your Path to <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A365D] via-[#2A4A7F] to-[#1A365D] bg-[length:200%_auto] animate-gradient">
                    Academic Success
                  </span>
                </h1>
                
                <p className="text-gray-500 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed">
                  AI-powered transcript analysis and global university matching designed for the modern ambitious student.
                </p>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
                >
                  <button 
                    onClick={() => document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group bg-[#1A365D] text-white px-8 py-4 rounded-2xl font-black text-lg flex items-center space-x-3 hover:bg-[#2A4A7F] transition-all shadow-2xl shadow-[#1A365D]/20"
                  >
                    <span>Start Analysis</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-4 rounded-2xl font-black text-lg text-[#1A365D] border-2 border-[#1A365D]/10 hover:bg-[#1A365D]/5 transition-all"
                  >
                    Create Profile
                  </button>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                id="scanner" 
                className="w-full max-w-2xl scroll-mt-32 relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-[#D9F99D]/20 to-[#1A365D]/5 rounded-[3rem] blur-2xl -z-10" />
                <GradeScanner onScanComplete={handleScanComplete} />
              </motion.div>

              {/* Stats/Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-16">
                {[
                  { title: 'AI OCR Analysis', desc: 'Instant grade extraction from any transcript format with 99.9% accuracy.', icon: <Search className="w-8 h-8" />, color: 'bg-blue-50' },
                  { title: 'Smart Matching', desc: 'Data-driven university tiering with real-time match probability engine.', icon: <Target className="w-8 h-8" />, color: 'bg-emerald-50' },
                  { title: 'Global Reach', desc: 'Showcase your skills and sports to elite admissions teams worldwide.', icon: <Globe className="w-8 h-8" />, color: 'bg-indigo-50' }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                  >
                    <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                      <div className="text-[#1A365D]">{feature.icon}</div>
                    </div>
                    <h3 className="font-black text-[#1A365D] text-xl mb-3 uppercase tracking-tight">{feature.title}</h3>
                    <p className="text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Destination Preview Section */}
            <section className="space-y-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="max-w-2xl"
                >
                  <div className="flex items-center space-x-2 text-[#1A365D] font-black text-xs uppercase tracking-[0.2em] mb-4">
                    <GraduationCap className="w-4 h-4" />
                    <span>Global Destinations</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black text-[#1A365D] font-heading tracking-tighter leading-none">
                    Explore Your <br />
                    <span className="text-gray-300">Future Campus</span>
                  </h2>
                  <p className="text-gray-500 mt-6 text-lg font-medium leading-relaxed">
                    Get an early look at universities where your talent can thrive. Submit your results to see match probability and personalized scholarship estimates.
                  </p>
                </motion.div>
                
                <motion.button 
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   onClick={() => {
                     document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
                   }}
                   className="group bg-[#1A365D] text-white px-10 py-5 rounded-2xl font-black text-sm flex items-center justify-center space-x-3 hover:bg-[#2A4A7F] transition-all shadow-xl shadow-[#1A365D]/10"
                >
                  <span>{user ? 'Analyze My Transcript' : 'Start Journey'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {(() => {
                  const localLandingUnis = MOCK_UNIVERSITIES.filter(u => u.location.toLowerCase().includes('kenya'));
                  const internationalLandingUnis = MOCK_UNIVERSITIES.filter(u => !u.location.toLowerCase().includes('kenya'));
                  const initialFeaturedLanding = [
                    internationalLandingUnis[0], // Harvard
                    localLandingUnis[1],         // Strathmore
                    internationalLandingUnis[1], // Oxford
                    localLandingUnis[0],         // Uni of Nairobi
                    internationalLandingUnis[2], // MIT
                    localLandingUnis[2],         // JKUAT
                  ].filter(Boolean);

                  const unisToShow = showAllUnisLanding ? MOCK_UNIVERSITIES : initialFeaturedLanding;

                  return unisToShow.map((uni, i) => (
                    <motion.div
                      key={uni.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i % 6) * 0.05 }}
                    >
                      <UniversityCard 
                        uni={uni} 
                        studentGpa={0} 
                        studentSkillsCount={0} 
                        showApply={false} 
                        showProbability={false} 
                      />
                    </motion.div>
                  ));
                })()}
              </div>

              <div className="flex justify-center pt-8">
                <motion.button 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  onClick={() => setShowAllUnisLanding(!showAllUnisLanding)}
                  className="border-2 border-[#1A365D] text-[#1A365D] hover:bg-[#1A365D]/5 active:scale-95 px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  {showAllUnisLanding ? 'Show Less' : 'Show All Universities'}
                </motion.button>
              </div>

              {/* Trust/Social Proof */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="pt-20 border-t border-gray-100 flex flex-col items-center space-y-10"
              >
                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Trusted by students from</p>
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
                  {['Ivy League', 'Russell Group', 'U15 Canada', 'Go8 Australia', 'Sky Universities'].map((group) => (
                    <span key={group} className="text-xl md:text-3xl font-black text-[#1A365D] font-heading tracking-tighter">{group}</span>
                  ))}
                </div>
              </motion.div>
            </section>
          </div>
        );
      case 'STUDENT_HUB':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-12 gap-6 animate-in slide-in-from-bottom-8 duration-500 max-w-[1700px] mx-auto">
            {/* Left: Dashboard (3 cols) */}
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <Dashboard 
                grades={grades} 
                skills={skills}
                recommendationLetter={recommendationLetter}
                onGradesChange={setGrades}
                onSkillsChange={setSkills}
                onLetterChange={setRecommendationLetter}
                onReset={handleReset}
              />
            </div>
            
            {/* Center: Recommendations (5 cols) */}
            <div className="lg:col-span-8 xl:col-span-5">
              <RecommendationHub 
                grades={grades} 
                skills={skills} 
                onViewAll={() => navigateTo('ALL_RECOMMENDATIONS')} 
                onApply={handleApply}
                applications={applications}
                onApplyScholarship={handleApplyScholarship}
              />
            </div>

            {/* Right: Persistant AI Counselor (4 cols) */}
            <div className="hidden xl:block xl:col-span-4 h-full">
              <div className="sticky top-28 h-[calc(100vh-140px)]">
                <CareerCounselor grades={grades} />
              </div>
            </div>

            {/* Mobile AI Counsel - Only shows if not desktop layout */}
            <div className="xl:hidden lg:col-span-12 mt-6">
              <CareerCounselor grades={grades} />
            </div>
          </div>
        );
      case 'ALL_RECOMMENDATIONS':
        return (
          <AllUniversities 
            grades={grades} 
            skills={skills} 
            onBack={() => navigateTo('STUDENT_HUB')} 
            onApply={handleApply}
          />
        );
      case 'APPLY':
        return selectedUni ? (
          <ApplicationForm 
            university={selectedUni} 
            studentGrades={grades} 
            studentSkills={skills} 
            recommendationLetter={recommendationLetter}
            onBack={() => navigateTo('STUDENT_HUB')}
            onSuccess={() => {
              const newApp: Application = {
                id: Math.random().toString(36).substr(2, 9),
                universityId: selectedUni.id,
                universityName: selectedUni.name,
                appliedDate: new Date().toLocaleDateString(),
                status: 'PENDING',
                scholarshipStatus: Math.random() > 0.5 ? 'PENDING' : 'NOT_APPLIED'
              };
              setApplications([...applications, newApp]);
              alert('Application submitted successfully!');
              navigateTo('UNIVERSITY_PORTAL');
            }}
          />
        ) : null;
      case 'PARTNER_LOGIN':
        return <PartnerLogin onLoginSuccess={() => navigateTo('UNIVERSITY_PORTAL')} onBack={() => navigateTo('LANDING')} />;
      case 'UNIVERSITY_PORTAL':
        return <UniversityPortal applications={applications} onLogout={() => navigateTo('LANDING')} grades={grades} skills={skills} recommendationLetter={recommendationLetter} />;
      case 'AUTH':
        return (
          <Auth 
            initialMode={authMode}
            onAuthSuccess={(u) => {
              setUser(u);
              setAuthMessage(null);
              navigateTo(grades.length > 0 ? 'STUDENT_HUB' : 'LANDING');
            }}
            onBack={() => {
              setAuthMessage(null);
              navigateTo('LANDING');
            }}
            message={authMessage || undefined}
          />
        );
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans selection:bg-[#D9F99D] selection:text-[#1A365D]">
      <nav className="bg-[#1A365D]/95 backdrop-blur-md text-white py-4 px-6 sticky top-0 z-50 border-b border-[#2A4A7F]">
        <div className="max-w-[1700px] mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => navigateTo('LANDING')}>
            <div className="w-10 h-10 bg-[#D9F99D] rounded-xl flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-[#1A365D] font-black text-xl">U</span>
            </div>
            <span className="text-2xl font-bold tracking-tight font-heading">
              Uni<span className="text-[#D9F99D]">Aid</span>
            </span>
          </div>
          <div className="hidden md:flex space-x-10 text-sm font-semibold items-center">
            <button onClick={() => navigateTo('LANDING')} className="hover:text-[#D9F99D] transition-colors relative">Home</button>
            {currentView !== 'UNIVERSITY_PORTAL' && (
              <button onClick={() => navigateTo('STUDENT_HUB')} disabled={grades.length === 0} className={`transition-colors relative ${grades.length === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-[#D9F99D]'}`}>Student Hub</button>
            )}
            
            {(applications.length > 0 || isPartnerView) && (
              <button 
                onClick={() => navigateTo(isPartnerView ? 'LANDING' : 'UNIVERSITY_PORTAL')} 
                className="hover:text-[#D9F99D] transition-colors text-[#D9F99D]"
              >
                {isPartnerView ? 'Switch to Student' : 'Application Status'}
              </button>
            )}
            
            {user && (
              <div className="flex items-center space-x-4 pl-4 border-l border-white/20">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-black uppercase tracking-widest text-[#D9F99D]">{user.name}</span>
                  <button onClick={() => setUser(null)} className="text-[10px] opacity-50 hover:opacity-100 uppercase font-bold tracking-tighter">Sign Out</button>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#D9F99D] flex items-center justify-center text-[#1A365D] font-black text-xs">
                  {user.name.charAt(0)}
                </div>
              </div>
            )}
          </div>
          <button 
            onClick={() => {
              if (user) {
                navigateTo(grades.length > 0 ? 'STUDENT_HUB' : 'LANDING');
              } else {
                document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-[#D9F99D] text-[#1A365D] px-6 py-2.5 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#D9F99D]/20"
          >
            {user ? (grades.length > 0 ? 'DASHBOARD' : 'HOME') : 'GET STARTED'}
          </button>
        </div>
      </nav>
      
      <main className="flex-1 w-full max-w-[1800px] mx-auto px-4 py-8 md:py-12">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-gray-200 py-10 mt-auto shrink-0 w-full">
        <div className="max-w-[1700px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#1A365D] rounded-lg flex items-center justify-center">
              <span className="text-[#D9F99D] font-black text-sm">U</span>
            </div>
            <span className="font-heading text-base font-black text-[#1A365D]">
              Uni<span className="text-[#2A4A7F]">Aid</span>
            </span>
          </div>
          
          <div className="text-center md:text-left text-xs text-gray-500 max-w-xl leading-relaxed">
            <p className="font-bold text-gray-700">© 2026 UniAid Academic Platform. All rights reserved.</p>
            <p className="mt-1 text-[10px] text-gray-400 font-medium">
              Disclaimer: UniAid is an intelligent student planning partner. Recommendation algorithms and mock scholarship funds are calculated dynamically to help guide candidates based on digitized credentials.
            </p>
          </div>

          <div className="flex gap-4 text-xs font-bold text-[#1A365D]">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:underline opacity-80 hover:opacity-100 transition-opacity">Terms of Use</a>
            <span className="text-gray-300">•</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:underline opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
