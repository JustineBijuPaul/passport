import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, Search, HelpCircle, MessageSquare, RefreshCw, ShieldCheck, FileCheck, MapPin, Clock, CheckCircle2, ArrowRight, Star } from 'lucide-react';

export default function HomePage() {
  const [userType, setUserType] = useState<'new' | 'existing' | null>(null);

  const quickLinks = [
    { icon: FileText, title: 'Apply For Passport', link: '/apply/new', color: '#005b9c' },
    { icon: Calendar, title: 'Check Appointment Availability', link: '/appointments', color: '#005b9c' },
    { icon: Search, title: 'Track Passport Application', link: '/track', color: '#005b9c' },
    { icon: MessageSquare, title: 'Register Feedback / Grievance', link: '/feedback', color: '#005b9c' },
    { icon: HelpCircle, title: 'Know About Our Miscellaneous Services', link: '/services', color: '#005b9c' },
  ];

  const services = [
    { icon: FileText, title: 'Fresh / Re-issue Ordinary Passport', link: '/apply/new' },
    { icon: Clock, title: 'Tatkaal Passport', link: '/apply/tatkal' },
    { icon: ShieldCheck, title: 'Diplomatic / Official Passport', link: '/apply/diplomatic' },
    { icon: FileCheck, title: 'Police Clearance Certificate', link: '/pcc' },
    { icon: RefreshCw, title: 'Identity Certificate (IC) / Passport Surrender Certificate (SC)', link: '/ic-sc' },
    { icon: MapPin, title: 'Line of Control (LoC) Permit', link: '/loc' },
    { icon: FileText, title: 'Passport Act and Rules', link: '/rules' },
    { icon: FileText, title: 'Annexures and Affidavits', link: '/annexures' },
  ];

  return (
    <div className="bg-white">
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
              <Link key={index} to={item.link}>
                <div className="hover-card text-center h-full">
                  <item.icon className="w-12 h-12 mx-auto mb-3 text-[#005b9c]" strokeWidth={1.5} />
                  <p className="text-[14px] text-[#191919] leading-tight">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <hr className="container my-8 border-gray-200" />

      {/* User Type Selection - Simplified */}
      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-8">Start Your Application</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div 
              className={`hover-card cursor-pointer border-2 ${userType === 'new' ? 'border-[#005b9c] bg-blue-50' : 'border-transparent'}`}
              onClick={() => setUserType('new')}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#005b9c]/10 rounded-lg">
                  <FileText className="h-8 w-8 text-[#005b9c]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-semibold text-[#191919] mb-2">First-time Applicant</h3>
                  <p className="text-[14px] text-[#666] mb-3">I'm applying for a passport for the first time</p>
                  <ul className="text-[13px] text-[#666] space-y-1">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Never had a passport before</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Need guidance on documents</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Want step-by-step help</li>
                  </ul>
                </div>
              </div>
            </div>

            <div 
              className={`hover-card cursor-pointer border-2 ${userType === 'existing' ? 'border-[#005b9c] bg-blue-50' : 'border-transparent'}`}
              onClick={() => setUserType('existing')}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <RefreshCw className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-semibold text-[#191919] mb-2">Existing Passport Holder</h3>
                  <p className="text-[14px] text-[#666] mb-3">I already have a passport and need to renew or update</p>
                  <ul className="text-[13px] text-[#666] space-y-1">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Passport renewal</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Update personal details</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Re-issue due to damage/loss</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {userType && (
            <div className="mt-8 text-center animate-fade-in">
              <Link to={userType === 'new' ? '/apply/new' : '/apply/renewal'}>
                <button className="btn-primary text-[16px] px-8 py-3">
                  Start Your Application <ArrowRight className="inline w-5 h-5 ml-2" />
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <hr className="container my-8 border-gray-200" />

      {/* Know About Our Services */}
      <div className="py-12 bg-white">
        <div className="container">
          <h2 className="text-[30px] text-center text-[#0c1364] mb-8">Know About Our Services</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <div className="service-card">
                  <service.icon className="w-14 h-14 text-[#005b9c] mb-4" strokeWidth={1.5} />
                  <p className="service-card-title">{service.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Global Services */}
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <a href="https://www.passportindia.gov.in/AppOnlineProject/online/aboutMission" target="_blank" rel="noopener noreferrer">
            <div className="hover-card border-2 border-[#005b9c]/20 text-center py-8">
              <img src="https://pspcdn.passportindia.gov.in/cdn/GroupEmbassy.svg" alt="Embassy" className="w-20 h-20 mx-auto mb-4" />
              <p className="text-[16px] text-[#191919]">
                Apply for Passport at Indian Missions (Embassy / High Commission) or Posts (Consulate Generals) abroad
              </p>
            </div>
          </a>
          <a href="https://www.passportindia.gov.in/AppOnlineProject/online/gep" target="_blank" rel="noopener noreferrer">
            <div className="hover-card border-2 border-[#005b9c]/20 text-center py-8">
              <img src="https://pspcdn.passportindia.gov.in/cdn/GepImage.svg" alt="GEP" className="w-20 h-20 mx-auto mb-4" />
              <p className="text-[16px] text-[#191919]">
                Global Entry Program (GEP) Verification
              </p>
            </div>
          </a>
        </div>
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
