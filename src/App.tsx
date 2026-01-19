import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Phone, Search, Facebook, Twitter, Youtube, Instagram, User, LogOut, PlayCircle } from 'lucide-react';
import HomePage from './pages/HomePage';
import AppointmentPage from './pages/AppointmentPage';
import ApplicationPage from './pages/ApplicationPage';
import SuccessPage from './pages/SuccessPage';
import AuthModal from './components/AuthModal';
import WelcomeGuide from './components/WelcomeGuide';
import NextStepBanner from './components/NextStepBanner';
import { TermProvider } from './components/TermExplainer';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import './index.css';

function AppContent() {
  const { user, logout, isAuthenticated } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<'login' | 'register'>('login');
  const [isWelcomeGuideOpen, setIsWelcomeGuideOpen] = useState(false);

  // System-guided flow: Always show guide first for unauthenticated users
  const handleProtectedAction = () => {
    if (isAuthenticated) {
      // User is already authenticated, allow direct access
      console.log('Authenticated user accessing service');
      return true;
    }
    // Force users through the guided flow
    setIsWelcomeGuideOpen(true);
    return false;
  };

  const handleWelcomePath = (path: 'new' | 'returning') => {
    setIsWelcomeGuideOpen(false);
    if (path === 'new') {
      setAuthModalView('register');
    } else {
      setAuthModalView('login');
    }
    setIsAuthModalOpen(true);
  };

  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-white">
      {/* System-guided Welcome Flow */}
      <WelcomeGuide 
        isOpen={isWelcomeGuideOpen}
        onClose={() => setIsWelcomeGuideOpen(false)}
        onSelectPath={handleWelcomePath}
      />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        defaultView={authModalView}
      />
      
      {/* Persistent Next Step Banner - Shows after login */}
      <NextStepBanner />
        
        {/* Top Government Bar */}
        <div className="gov-header-bar">
          <div className="container flex items-center justify-between">
            <p className="text-[13px] text-[#191919]">{currentDate}</p>
            <div className="flex items-center gap-3">
              <a href="#MainContent" className="text-[13px] text-[#191919] hover:underline">Skip to Main Content</a>
              <a href="#" className="text-[13px] text-[#191919] hover:underline">Screen Reader Access</a>
              <a href="#" className="text-[13px] text-[#191919] hover:underline">Sitemap</a>
              <div className="flex items-center gap-1 bg-[#f5dc98] rounded px-2 py-0.5">
                <span className="text-[11px] cursor-pointer hover:text-[#005b9c]">A-</span>
                <span className="text-[13px] cursor-pointer hover:text-[#005b9c]">A</span>
                <span className="text-[15px] cursor-pointer hover:text-[#005b9c]">A+</span>
              </div>
              <button className="text-[13px] text-[#191919] hover:underline flex items-center gap-1">
                <span>🇮🇳</span> Hindi
              </button>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span className="text-[13px]">National Call Center: <b>1800-258-1800</b></span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <header className="main-header">
          <div className="container">
            <div className="flex items-center justify-between gap-6">
              {/* Logo Section */}
              <Link to="/" className="flex items-center gap-3 shrink-0">
                <img 
                  src="https://pspcdn.passportindia.gov.in/cdn/emblem_new.webp" 
                  alt="Government of India Emblem" 
                  className="h-18 w-12"
                />
                <div>
                  <h1 className="text-[30px] font-normal text-[#191919]">Passport Seva</h1>
                  <p className="text-[9px] text-[#191919] -mt-1">Ministry of External Affairs, Government of India</p>
                </div>
              </Link>
              
              {/* Navigation - Centered */}
              <nav className="hidden lg:flex items-center justify-center flex-1">
                <Link to="/" className="nav-link font-medium" title="Home">Home</Link>
                <div className="nav-item relative group">
                  <button className="nav-link flex items-center gap-1" title="About Us">
                    About Us <span className="text-[10px]">▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Mission & Vision</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">About Passport Seva</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">About PSP</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">History of Passport</a>
                  </div>
                </div>
                <div className="nav-item relative group">
                  <button className="nav-link flex items-center gap-1" title="Passport Offices">
                    Passport Offices <span className="text-[10px]">▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Passport Seva Kendras</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Post Office PSKs</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Regional Passport Offices</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Indian Missions Abroad</a>
                  </div>
                </div>
                <div className="nav-item relative group">
                  <button className="nav-link flex items-center gap-1" title="Services">
                    Services <span className="text-[10px]">▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <button 
                      onClick={handleProtectedAction}
                      className="dropdown-item text-left w-full"
                    >
                      Apply for Fresh Passport
                    </button>
                    <button 
                      onClick={handleProtectedAction}
                      className="dropdown-item text-left w-full"
                    >
                      Reissue of Passport
                    </button>
                    <button 
                      onClick={handleProtectedAction}
                      className="dropdown-item text-left w-full"
                    >
                      Tatkaal Passport
                    </button>
                    <button 
                      onClick={handleProtectedAction}
                      className="dropdown-item text-left w-full"
                    >
                      Police Clearance Certificate
                    </button>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Track Application Status</a>
                    <Link to="/appointments" className="dropdown-item">Book Appointment</Link>
                  </div>
                </div>
                <div className="nav-item relative group">
                  <button className="nav-link flex items-center gap-1" title="Useful Links">
                    Useful Links <span className="text-[10px]">▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Document Advisor</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Fee Calculator</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Annexures & Affidavits</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">FAQs</a>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Download Forms</a>
                  </div>
                </div>
                <div className="nav-item relative group">
                  <button className="nav-link flex items-center gap-1" title="Contact Us">
                    Contact Us <span className="text-[10px]">▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Contact Details</a>
                    <Link to="/feedback" className="dropdown-item">Feedback / Grievance</Link>
                    <a href="#" rel="noopener noreferrer" className="dropdown-item">Register Complaint</a>
                  </div>
                </div>
              </nav>

              {/* Search & Buttons */}
              <div className="flex items-center gap-3 shrink-0">
                <button className="w-9 h-9 rounded-full border border-[#005b9c] flex items-center justify-center hover:bg-[#005b9c] group transition-colors">
                  <Search className="w-4 h-4 text-[#005b9c] group-hover:text-white" />
                </button>
                
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded border border-[#005b9c]/20">
                      <User className="w-4 h-4 text-[#005b9c]" />
                      <span className="text-[14px] text-[#191919] font-medium">Mr. {user.name.split(' ')[0]}</span>
                    </div>
                    <button 
                      onClick={logout}
                      className="flex items-center gap-2 px-4 py-2 rounded border border-red-500 text-red-500 hover:bg-red-50 transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-[14px] font-medium">Logout</span>
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setIsWelcomeGuideOpen(true)}
                    className="btn-register flex items-center gap-2"
                    title="Get Started with Passport Services"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Get Started
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Ticker */}
        <div className="ticker">
          <div className="ticker-content text-[13px] text-[#191919]">
            &nbsp;&nbsp;&nbsp;&nbsp;📢 Applicants having appointment at PSK may please note the office timings. Visit respective RPO pages for details.
            &nbsp;&nbsp;&nbsp;&nbsp;📢 For urgent passport requirements, use Tatkal service (additional fees apply).
            &nbsp;&nbsp;&nbsp;&nbsp;📢 Document verification is mandatory for all applications.
          </div>
        </div>

        {/* Main Content */}
        <main id="MainContent">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/apply" element={<ApplicationPage />} />
            <Route path="/appointments" element={<AppointmentPage />} />
            <Route path="/application/success" element={<SuccessPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="grid md:grid-cols-4 gap-8">
              {/* External Links */}
              <div className="md:col-span-2">
                <h3 className="footer-title">External Links</h3>
                <div className="grid grid-cols-2 gap-x-8">
                  <div className="space-y-2">
                    <a href="https://www.mea.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">Ministry of External Affairs</a>
                    <a href="https://www.india.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">National Portal of India</a>
                    <a href="https://indianvisaonline.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">eVisa / Visa On Arrival</a>
                    <a href="https://boi.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">Bureau of Immigration</a>
                    <a href="#" className="footer-link">Consular Services</a>
                  </div>
                  <div className="space-y-2">
                    <a href="https://emigrate.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">eMigrate</a>
                    <a href="https://madad.gov.in" className="footer-link" target="_blank" rel="noopener noreferrer">MADAD</a>
                    <a href="https://indiacode.nic.in" className="footer-link" target="_blank" rel="noopener noreferrer">India Code Portal</a>
                    <a href="#" className="footer-link">Attestation / Apostile</a>
                    <a href="#" className="footer-link">NCW Women Help Line</a>
                  </div>
                </div>
              </div>

              {/* Legal Information */}
              <div>
                <h3 className="footer-title">Legal Information</h3>
                <div className="space-y-2">
                  <a href="#" className="footer-link">Terms & Conditions</a>
                  <a href="#" className="footer-link">Privacy Policy</a>
                  <a href="#" className="footer-link">Copyright Policy</a>
                  <a href="#" className="footer-link">Hyperlinking Policy</a>
                </div>
                <h3 className="footer-title mt-6">Help</h3>
                <div className="space-y-2">
                  <a href="#" className="footer-link">FAQs</a>
                  <a href="#" className="footer-link">Feedback / Grievance</a>
                </div>
              </div>

              {/* Connect with Us */}
              <div>
                <h3 className="footer-title">Connect with Us</h3>
                <div className="flex items-start gap-3 mb-4">
                  <Phone className="w-5 h-5 mt-1" />
                  <div>
                    <p className="text-[14px]">National Call Center</p>
                    <p className="text-[18px] font-bold text-white">1800-258-1800</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <a href="https://facebook.com/passportindia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="https://twitter.com/passportsevamea" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <hr className="border-gray-700 my-6" />
            
            <div className="text-center text-[14px] text-gray-400">
              <p>©Content Owned By Ministry Of External Affairs, Government Of India | Site Maintained By Tata Consultancy Services Ltd.</p>
              <p className="mt-2">Visitors: 25,065,255 | Last updated on: {new Date().toLocaleDateString('en-GB')}</p>
            </div>
          </div>
        </footer>
      </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TermProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TermProvider>
    </AuthProvider>
  );
}
