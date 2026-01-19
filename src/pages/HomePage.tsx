import { useState, useEffect } from 'react';
import GroupEmbassy from '../assets/GroupEmbassy.svg';
import GepImage from '../assets/GepImage.svg';
import { Link } from 'react-router-dom';
import { FileText, Calendar, Search, HelpCircle, MessageSquare, RefreshCw, ShieldCheck, FileCheck, MapPin, Clock, Star, AlertTriangle } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import WelcomeGuide from '../components/WelcomeGuide';
import Tooltip from '../components/Tooltip';
import { useAuth } from '../contexts/AuthContext';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<'login' | 'register'>('login');
  const [isWelcomeGuideOpen, setIsWelcomeGuideOpen] = useState(false);

  useEffect(() => {
    // Show welcome guide for first-time visitors
    const hasVisited = localStorage.getItem('hasVisitedPassportSeva');
    if (!hasVisited) {
      setIsWelcomeGuideOpen(true);
      localStorage.setItem('hasVisitedPassportSeva', 'true');
    }
  }, []);

  const handleWelcomePath = (path: 'new' | 'returning') => {
    setIsWelcomeGuideOpen(false);
    if (path === 'new') {
      setAuthModalView('register');
    } else {
      setAuthModalView('login');
    }
    setIsAuthModalOpen(true);
  };

  const handleServiceClick = (service: { requiresAuth?: boolean; link?: string; external?: boolean }) => {
    // If user is already authenticated or service doesn't require auth, allow access
    if (!service.requiresAuth || isAuthenticated) {
      // For now, authenticated users can access - in future, navigate to actual application page
      console.log('Service accessed by authenticated user');
      return;
    }
    
    // If not authenticated and requires auth, show login modal
    setAuthModalView('login');
    setIsAuthModalOpen(true);
  };

  const quickLinks = [
    { icon: FileText, title: 'Apply For Passport', requiresAuth: true },
    { icon: Calendar, title: 'Check Appointment Availability', link: '/appointments', requiresAuth: false },
    { icon: Search, title: 'Track Passport Application', link: 'https://www.passportindia.gov.in/AppOnlineProject/statusTracker/trackStatusInPass498', external: true },
    { icon: MessageSquare, title: 'Register Feedback / Grievance', link: 'https://www.passportindia.gov.in/AppOnlineProject/online/feedbackRegistration', external: true },
    { icon: HelpCircle, title: 'Know About Our Miscellaneous Services', link: 'https://www.passportindia.gov.in/AppOnlineProject/online/knowAboutMiscServices', external: true },
  ];

  const services = [
    { icon: FileText, title: 'Fresh / Re-issue Ordinary Passport', requiresAuth: true },
    { icon: Clock, title: 'Tatkaal Passport', requiresAuth: true },
    { icon: ShieldCheck, title: 'Diplomatic / Official Passport', requiresAuth: true },
    { icon: FileCheck, title: 'Police Clearance Certificate', requiresAuth: true },
    { icon: RefreshCw, title: 'Identity Certificate (IC) / Passport Surrender Certificate (SC)', requiresAuth: true },
    { icon: MapPin, title: 'Line of Control (LoC) Permit', requiresAuth: true },
    { icon: FileText, title: 'Passport Act and Rules', link: 'https://www.passportindia.gov.in/AppOnlineProject/online/passportAct', external: true },
    { icon: FileText, title: 'Annexures and Affidavits', link: 'https://www.passportindia.gov.in/AppOnlineProject/online/annexure', external: true },
  ];

  return (
    <div className="bg-white">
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
      
      {/* Hero Banner */}
      <div className="hero-banner relative overflow-hidden">
        <div className="container relative z-10">
          <div className="py-16 md:py-24">
            <p className="text-[14px] font-bold tracking-wide mb-2 text-[#f5dc98]">
              WELCOME TO PASSPORT SEVA
            </p>
            <h1 className="text-[34px] md:text-[42px] leading-tight max-w-2xl font-light">
              Delivering Passport services to citizens in a timely, accessible and reliable manner
            </h1>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5"></div>
        <div className="absolute -right-10 -bottom-32 w-64 h-64 rounded-full bg-white/5"></div>
      </div>

      {/* Quick Links Section */}
      <div className="quick-links-section -mt-8 relative z-20">
        <div className="container">
          <h2 className="section-title">Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {quickLinks.map((item, index) => (
              item.requiresAuth && !isAuthenticated ? (
                <div key={index} onClick={() => handleServiceClick(item)} className="cursor-pointer">
                  <div className="hover-card text-center h-full">
                    <item.icon className="w-12 h-12 mx-auto mb-3 text-[#005b9c]" strokeWidth={1.5} />
                    <p className="text-[14px] text-[#191919] leading-tight">{item.title}</p>
                  </div>
                </div>
              ) : item.requiresAuth && isAuthenticated ? (
                <div key={index} onClick={() => handleServiceClick(item)} className="cursor-pointer">
                  <div className="hover-card text-center h-full">
                    <item.icon className="w-12 h-12 mx-auto mb-3 text-[#005b9c]" strokeWidth={1.5} />
                    <p className="text-[14px] text-[#191919] leading-tight">{item.title}</p>
                    <span className="text-xs text-green-600 mt-1 block">✓ Authenticated</span>
                  </div>
                </div>
              ) : item.external ? (
                <a key={index} href={item.link} target="_blank" rel="noopener noreferrer">
                  <div className="hover-card text-center h-full">
                    <item.icon className="w-12 h-12 mx-auto mb-3 text-[#005b9c]" strokeWidth={1.5} />
                    <p className="text-[14px] text-[#191919] leading-tight">{item.title}</p>
                  </div>
                </a>
              ) : (
                <Link key={index} to={item.link!}>
                  <div className="hover-card text-center h-full">
                    <item.icon className="w-12 h-12 mx-auto mb-3 text-[#005b9c]" strokeWidth={1.5} />
                    <p className="text-[14px] text-[#191919] leading-tight">{item.title}</p>
                  </div>
                </Link>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Important Information Section */}
      <div className="py-8 bg-amber-50 border-y border-amber-200">
        <div className="container">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-amber-900 mb-3">Before You Apply - Important Requirements</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">Required Documents</h4>
                  <ul className="text-sm text-amber-900 space-y-1">
                    <li>• <strong>Proof of Address:</strong> Aadhaar Card, Voter ID, or Utility Bill</li>
                    <li>• <strong>Date of Birth Proof:</strong> Birth Certificate, School Leaving Certificate, or Aadhaar</li>
                    <li>• <strong>Identity Proof:</strong> Aadhaar, PAN Card, or Driving License</li>
                    <li>• <strong>Recent Photograph:</strong> Passport-size (white background, 51mm x 51mm)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">
                    <Tooltip term="Tatkaal Service" definition="Tatkaal means 'Immediate' - expedited passport processing available for urgent travel needs. Processing time is 1-3 working days with additional fees.">
                      Tatkaal Service Rules
                    </Tooltip>
                  </h4>
                  <ul className="text-sm text-amber-900 space-y-1">
                    <li>• Processing time: <strong>1-3 working days</strong></li>
                    <li>• Additional fee of ₹2,000 for regular passport</li>
                    <li>• Proof of urgency required (air ticket/visa/medical emergency)</li>
                    <li>• Appointment needed at <Tooltip term="PSK/POPSK" definition="PSK (Passport Seva Kendra) and POPSK (Post Office Passport Seva Kendra) are government centers where passport services are provided.">PSK/POPSK</Tooltip></li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-3 bg-amber-100 rounded">
                <p className="text-sm text-amber-900">
                  <strong>Note:</strong> Missing or incorrect documents will cause delays. Ensure all documents are scanned clearly and meet the specified requirements before submitting your application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Know About Our Services */}
      <div className="py-12 bg-white">
        <div className="container">
          <h2 className="text-[30px] text-center text-[#0c1364] mb-8">Know About Our Services</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              service.requiresAuth && !isAuthenticated ? (
                <div key={index} onClick={() => handleServiceClick(service)} className="cursor-pointer">
                  <div className="service-card">
                    <service.icon className="w-14 h-14 text-[#005b9c] mb-4" strokeWidth={1.5} />
                    <p className="service-card-title">{service.title}</p>
                  </div>
                </div>
              ) : service.requiresAuth && isAuthenticated ? (
                <div key={index} onClick={() => handleServiceClick(service)} className="cursor-pointer">
                  <div className="service-card">
                    <service.icon className="w-14 h-14 text-[#005b9c] mb-4" strokeWidth={1.5} />
                    <p className="service-card-title">{service.title}</p>
                    <span className="text-xs text-green-600 mt-2 block">✓ Authenticated</span>
                  </div>
                </div>
              ) : service.external ? (
                <a key={index} href={service.link} target="_blank" rel="noopener noreferrer">
                  <div className="service-card">
                    <service.icon className="w-14 h-14 text-[#005b9c] mb-4" strokeWidth={1.5} />
                    <p className="service-card-title">{service.title}</p>
                  </div>
                </a>
              ) : (
                <Link key={index} to={service.link!}>
                  <div className="service-card">
                    <service.icon className="w-14 h-14 text-[#005b9c] mb-4" strokeWidth={1.5} />
                    <p className="service-card-title">{service.title}</p>
                  </div>
                </Link>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Global Services */}
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <a href="https://www.passportindia.gov.in/AppOnlineProject/online/aboutMission" target="_blank" rel="noopener noreferrer">
            <div className="service-card">
              <img src={GroupEmbassy} alt="Embassy" className="w-14 h-14 text-[#005b9c] mb-4" />
              <p className="service-card-title">
                Apply for Passport at Indian Missions (Embassy / High Commission) or Posts (Consulate Generals) abroad
              </p>
            </div>
          </a>
          <a href="https://www.passportindia.gov.in/AppOnlineProject/online/gep" target="_blank" rel="noopener noreferrer">
            <div className="service-card">
              <img src={GepImage} alt="GEP" className="w-14 h-14 text-[#005b9c] mb-4" />
              <p className="service-card-title">
                Global Entry Program (GEP) Verification
              </p>
            </div>
          </a>
        </div>
        <br />
      </div>

      {/* Statistics Section */}
      <div className="stats-section">
        <div className="container">
          <h2 className="stats-title">Statistics From Last Week</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="stat-number">511278+</p>
              <p className="stat-label"><b>Appointments Released</b></p>
            </div>
            <div>
              <p className="stat-number">327948+</p>
              <p className="stat-label"><b>Applications Processed</b></p>
            </div>
            <div>
              <p className="stat-number">270601+</p>
              <p className="stat-label"><b>Passports Issued</b></p>
            </div>
          </div>
        </div>
      </div>

      {/* Public Notice Section */}
      <div className="announcement-section">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[30px] text-[#0c1364]">Public Notice</h2>
            <button className="btn-primary">View More</button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="announcement-card">
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">Tatkaal Passport</h3>
              <p className="text-[14px] text-[#666] mb-3">
                For obtaining Passport under Tatkaal scheme, along with the address, birth and non-ECR proofs (as applicable) applicants have to submit additional documents.
              </p>
              <a href="#" className="text-[#005b9c] text-[14px] font-medium hover:underline">Know More</a>
            </div>
            <div className="announcement-card">
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">Appointment Opening Time</h3>
              <p className="text-[14px] text-[#666] mb-3">
                Normal/Tatkaal appointments opening time corresponding to each Passport Office. Check your regional office timings.
              </p>
              <a href="#" className="text-[#005b9c] text-[14px] font-medium hover:underline">Know More</a>
            </div>
            <div className="announcement-card">
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">Advisory for Indians Going Abroad</h3>
              <p className="text-[14px] text-[#666] mb-3">
                Advisory for Indian citizens going for job in a foreign country. Go Safe Go Trained.
              </p>
              <a href="#" className="text-[#005b9c] text-[14px] font-medium hover:underline">Know More</a>
            </div>
          </div>
        </div>
      </div>

      {/* Helpdesk Section */}
      <div className="bg-linear-to-r from-[#0c1364] to-[#005b9c] text-white py-16">
        <div className="container text-center">
          <div className="flex justify-center gap-2 mb-4">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-[#f5dc98] text-[#f5dc98]" />)}
          </div>
          <h2 className="text-[30px] mb-4">Benefiting citizens applying for Passport</h2>
          <p className="text-[18px] text-white/80 max-w-2xl mx-auto mb-4">
            Simplifying the process of getting a Passport. Making sure that each applicant is issued a Passport in a seamless and timely manner.
          </p>
          <p className="text-[18px] text-white/80 mb-8">
            We are available 24/7 to help you with your Passport journey.
          </p>
          <a href="mailto:helpdesk@passportindia.gov.in">
            <button className="bg-white text-[#005b9c] px-8 py-3 rounded font-medium hover:bg-gray-100 transition-colors">
              Write to our Helpdesk
            </button>
          </a>
        </div>
      </div>

      {/* Common Terms Explained */}
      <div className="py-12 bg-gray-50">
        <div className="container">
          <h2 className="text-[30px] text-center text-[#0c1364] mb-8">Common Terms Explained</h2>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="hover-card">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-[#005b9c] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">PSK / POPSK</h3>
                  <p className="text-[14px] text-[#666]">
                    <strong>Passport Seva Kendra</strong> - The government office where you submit documents and complete biometric verification (photo, fingerprints).
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-[#005b9c] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">Tatkaal Service</h3>
                  <p className="text-[14px] text-[#666]">
                    <strong>Urgent/Express Service</strong> - Get your passport faster (1-3 days) for an additional fee. Requires additional documents.
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-[#005b9c] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">ARN (Application Reference Number)</h3>
                  <p className="text-[14px] text-[#666]">
                    Your unique tracking number received after submitting the application. Save it to check your status!
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-[#005b9c] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">ECR / Non-ECR</h3>
                  <p className="text-[14px] text-[#666]">
                    <strong>Emigration Check Required</strong> - Based on education level. Determines if you need clearance to work in certain countries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
