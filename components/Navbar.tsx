
import React from 'react';

const Navbar: React.FC = () => {
  const handleNavLinkClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    alert(`${link} section is currently under development. Stay tuned for updates!`);
  };

  return (
    <nav className="bg-[#1A365D] text-white py-4 px-6 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-10 h-10 bg-[#D9F99D] rounded-lg flex items-center justify-center">
            <span className="text-[#1A365D] font-bold text-xl">U</span>
          </div>
          <span className="text-2xl font-bold tracking-tight font-heading">
            Uni<span className="text-[#D9F99D]">Aid</span>
          </span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#" onClick={(e) => handleNavLinkClick(e, 'How it Works')} className="hover:text-[#D9F99D] transition-colors">How it Works</a>
          <a href="#" onClick={(e) => handleNavLinkClick(e, 'University Partners')} className="hover:text-[#D9F99D] transition-colors">University Partners</a>
          <a href="#" onClick={(e) => handleNavLinkClick(e, 'Careers')} className="hover:text-[#D9F99D] transition-colors">Careers</a>
          <a href="#" onClick={(e) => handleNavLinkClick(e, 'Support')} className="hover:text-[#D9F99D] transition-colors">Support</a>
        </div>
        <button 
          onClick={(e) => handleNavLinkClick(e, 'Join Community')}
          className="bg-[#D9F99D] text-[#1A365D] px-5 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Join Community
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
