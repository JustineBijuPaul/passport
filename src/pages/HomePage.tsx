import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GroupEmbassy from "../assets/GroupEmbassy.svg";
import GepImage from "../assets/GepImage.svg";
import { Link } from "react-router-dom";
import {
  FileText,
  Calendar,
  Search,
  HelpCircle,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  FileCheck,
  MapPin,
  Clock,
  Star,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import WelcomeGuide from "../components/WelcomeGuide";
import AuthModal from "../components/AuthModal";
import ApplicationJourney from "../components/ApplicationJourney";
import { Term } from "../components/TermExplainer";
import { useAuth } from "../contexts/AuthContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isWelcomeGuideOpen, setIsWelcomeGuideOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<"login" | "register">(
    "login",
  );

  // System-guided flow: Always show guide first for unauthenticated users
  const handleProtectedService = () => {
    if (isAuthenticated) {
      // User is already authenticated, navigate to application
      navigate("/apply");
      return;
    }
    // Force users through the guided flow - NOT directly to login
    setIsWelcomeGuideOpen(true);
  };

  const handleWelcomePath = (path: "new" | "returning") => {
    setIsWelcomeGuideOpen(false);
    if (path === "new") {
      setAuthModalView("register");
    } else {
      setAuthModalView("login");
    }
    setIsAuthModalOpen(true);
  };

  const quickLinks = [
    {
      icon: Calendar,
      title: "Check Appointment Availability",
      link: "/appointments",
      requiresAuth: false,
    },
    {
      icon: Search,
      title: "Track Application Status",
      link: "https://www.passportindia.gov.in/AppOnlineProject/statusTracker/trackStatusInPass498",
      external: true,
    },
    {
      icon: MessageSquare,
      title: "Feedback / Grievance",
      link: "https://www.passportindia.gov.in/AppOnlineProject/online/feedbackRegistration",
      external: true,
    },
    {
      icon: HelpCircle,
      title: "Miscellaneous Services",
      link: "https://www.passportindia.gov.in/AppOnlineProject/online/knowAboutMiscServices",
      external: true,
    },
  ];

  const services = [
    {
      icon: FileText,
      title: "Fresh / Re-issue Ordinary Passport",
      requiresAuth: true,
    },
    {
      icon: Clock,
      title: "Tatkaal Passport (Urgent)",
      requiresAuth: true,
      hasTerm: "Tatkaal",
    },
    {
      icon: ShieldCheck,
      title: "Diplomatic / Official Passport",
      requiresAuth: true,
    },
    {
      icon: FileCheck,
      title: "Police Clearance Certificate",
      requiresAuth: true,
    },
    {
      icon: RefreshCw,
      title: "Identity Certificate (IC) / Passport Surrender Certificate (SC)",
      requiresAuth: true,
    },
    { icon: MapPin, title: "Line of Control (LoC) Permit", requiresAuth: true },
    {
      icon: FileText,
      title: "Passport Act and Rules",
      link: "https://www.passportindia.gov.in/AppOnlineProject/online/passportAct",
      external: true,
    },
    {
      icon: FileText,
      title: "Annexures and Affidavits",
      link: "https://www.passportindia.gov.in/AppOnlineProject/online/annexure",
      external: true,
      hasTerm: "Annexure",
    },
  ];

  return (
    <div className="bg-white">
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

      {/* Hero Banner with SINGLE PRIMARY CTA */}
      <div className="hero-banner relative overflow-hidden">
        <div className="container relative z-10">
          <div className="py-12 md:py-20 flex flex-col md:flex-row items-start gap-8">
            <div>
              <p className="text-[14px] font-bold tracking-wide mb-2 text-[#f5dc98]">
                WELCOME TO PASSPORT SEVA
              </p>
              <h1 className="text-[34px] md:text-[42px] leading-tight max-w-2xl font-light mb-8">
                DELIVERING PASSPORT SERVICES TO CITIZENS IN A TIMELY, ACCESSIBLE AND RELIABLE MANNER.
              </h1>
            </div>

            {/* PRIMARY CTA - Single dominant action */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-xl border border-white/20">
              <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
                {isAuthenticated
                  ? "You're Ready to Apply!"
                  : "Start Your Passport Journey"}
              </h2>
              <p className="text-white/80 text-xs md:text-sm mb-3 md:mb-4">
                {isAuthenticated
                  ? "Your account is active. Click below to begin your passport application."
                  : "New to Passport Seva? We'll guide you through every step - registration, documents, and application."}
              </p>

              <button
                onClick={handleProtectedService}
                className="w-full bg-[#f5dc98] hover:bg-[#e5cc88] text-[#0c1364] font-bold py-3 md:py-4 px-4 md:px-6 rounded-lg text-base md:text-lg flex items-center justify-center gap-2 md:gap-3 transition-all hover:gap-4 shadow-lg"
              >
                {isAuthenticated ? (
                  <>
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="hidden sm:inline">Apply for Passport Now</span>
                    <span className="sm:hidden">Apply Now</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Get Started - It's Free</span>
                    <span className="sm:hidden">Get Started</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </>
                )}
              </button>

              <p className="text-white/60 text-xs mt-3 text-center">
                {isAuthenticated
                  ? "Logged in as " + (isAuthenticated ? "verified user" : "")
                  : "Takes only 2 minutes to create an account"}
              </p>
            </div>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5"></div>
        <div className="absolute -right-10 -bottom-32 w-64 h-64 rounded-full bg-white/5"></div>
      </div>

      {/* Quick Links Section - Now SECONDARY */}
      <div className="quick-links-section -mt-4 md:-mt-8 relative z-20">
        <div className="container">
          <h2 className="section-title text-[#666] text-base md:text-lg">Other Quick Links</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {quickLinks.map((item, index) =>
              item.external ? (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="hover-card text-center h-full">
                    <item.icon
                      className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-2 md:mb-3 text-[#005b9c]"
                      strokeWidth={1.5}
                    />
                    <p className="text-[11px] md:text-[13px] text-[#191919] leading-tight">
                      {item.title}
                    </p>
                  </div>
                </a>
              ) : (
                <Link key={index} to={item.link!}>
                  <div className="hover-card text-center h-full">
                    <item.icon
                      className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-2 md:mb-3 text-[#005b9c]"
                      strokeWidth={1.5}
                    />
                    <p className="text-[11px] md:text-[13px] text-[#191919] leading-tight">
                      {item.title}
                    </p>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Important Information Section */}
      <div className="py-6 md:py-8 bg-amber-50 border-y border-amber-200">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
            <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-amber-600 shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-amber-900 mb-3">
                Before You Apply - Important Requirements
              </h3>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2 text-sm md:text-base">
                    Required Documents
                  </h4>
                  <ul className="text-xs md:text-sm text-amber-900 space-y-1">
                    <li>
                      • <strong>Proof of Address:</strong> Aadhaar Card, Voter
                      ID, or Utility Bill
                    </li>
                    <li>
                      • <strong>Date of Birth Proof:</strong> Birth Certificate,
                      School Leaving Certificate, or Aadhaar
                    </li>
                    <li>
                      • <strong>Identity Proof:</strong> Aadhaar, PAN Card, or
                      Driving License
                    </li>
                    <li>
                      • <strong>Recent Photograph:</strong> Passport-size (white
                      background, 51mm x 51mm)
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">
                    <Term term="Tatkaal">Tatkaal Service</Term> Rules
                  </h4>
                  <ul className="text-sm text-amber-900 space-y-1">
                    <li>
                      • Processing time: <strong>1-3 working days</strong>
                    </li>
                    <li>• Additional fee of ₹2,000 for regular passport</li>
                    <li>
                      • Proof of urgency required (air ticket/visa/medical
                      emergency)
                    </li>
                    <li>
                      • Appointment needed at <Term term="PSK">PSK</Term>/
                      <Term term="POPSK">POPSK</Term>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-3 bg-amber-100 rounded">
                <p className="text-sm text-amber-900">
                  <strong>Note:</strong> Missing or incorrect documents will
                  cause delays. Ensure all documents are scanned clearly and
                  meet the specified requirements before submitting your
                  application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Journey - Level 3 Fix: Mental model for entire process */}
      <div className="py-12 bg-white">
        <div className="container">
          <h2 className="text-[30px] text-center text-[#0c1364] mb-2">
            How Passport Application Works
          </h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Your complete journey from start to finish. Click on any step to
            learn more.
          </p>
          <ApplicationJourney
            variant="full"
            currentStep={isAuthenticated ? 2 : 1}
          />
        </div>
      </div>

      {/* Know About Our Services */}
      <div className="py-8 md:py-12 bg-gray-50">
        <div className="container">
          <h2 className="text-[24px] md:text-[30px] text-center text-[#0c1364] mb-6 md:mb-8">
            Know About Our Services
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {services.map((service, index) =>
              service.requiresAuth && !isAuthenticated ? (
                <div
                  key={index}
                  onClick={handleProtectedService}
                  className="cursor-pointer"
                >
                  <div className="service-card">
                    <service.icon
                      className="w-14 h-14 text-[#005b9c] mb-4"
                      strokeWidth={1.5}
                    />
                    <p className="service-card-title">{service.title}</p>
                    <span className="text-xs text-amber-600 mt-2 hidden">
                      Login Required
                    </span>
                  </div>
                </div>
              ) : service.requiresAuth && isAuthenticated ? (
                <div
                  key={index}
                  onClick={handleProtectedService}
                  className="cursor-pointer"
                >
                  <div className="service-card">
                    <service.icon
                      className="w-14 h-14 text-[#005b9c] mb-4"
                      strokeWidth={1.5}
                    />
                    <p className="service-card-title">{service.title}</p>
                    <span className="text-xs text-green-600 mt-2 hidden">
                      ✓ Ready to Apply
                    </span>
                  </div>
                </div>
              ) : service.external ? (
                <a
                  key={index}
                  href={service.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="service-card">
                    <service.icon
                      className="w-14 h-14 text-[#005b9c] mb-4"
                      strokeWidth={1.5}
                    />
                    <p className="service-card-title">{service.title}</p>
                  </div>
                </a>
              ) : (
                <Link key={index} to={service.link!}>
                  <div className="service-card">
                    <service.icon
                      className="w-14 h-14 text-[#005b9c] mb-4"
                      strokeWidth={1.5}
                    />
                    <p className="service-card-title">{service.title}</p>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Global Services */}
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="https://www.passportindia.gov.in/AppOnlineProject/online/aboutMission"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="service-card">
              <img
                src={GroupEmbassy}
                alt="Embassy"
                className="w-14 h-14 text-[#005b9c] mb-4"
              />
              <p className="service-card-title">
                Apply for Passport at Indian Missions (Embassy / High
                Commission) or Posts (Consulate Generals) abroad
              </p>
            </div>
          </a>
          <a
            href="https://www.passportindia.gov.in/AppOnlineProject/online/gep"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="service-card">
              <img
                src={GepImage}
                alt="GEP"
                className="w-14 h-14 text-[#005b9c] mb-4"
              />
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
              <p className="stat-label">
                <b>Appointments Released</b>
              </p>
            </div>
            <div>
              <p className="stat-number">327948+</p>
              <p className="stat-label">
                <b>Applications Processed</b>
              </p>
            </div>
            <div>
              <p className="stat-number">270601+</p>
              <p className="stat-label">
                <b>Passports Issued</b>
              </p>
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
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">
                <Term term="Tatkaal">Tatkaal</Term> Passport
              </h3>
              <p className="text-[14px] text-[#666] mb-3">
                For obtaining Passport under <Term term="Tatkaal">Tatkaal</Term>{" "}
                scheme, along with the address, birth and{" "}
                <Term term="Non-ECR">non-ECR</Term> proofs (as applicable)
                applicants have to submit additional documents.
              </p>
              <a
                href="#"
                className="text-[#005b9c] text-[14px] font-medium hover:underline"
              >
                Know More
              </a>
            </div>
            <div className="announcement-card">
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">
                Appointment Opening Time
              </h3>
              <p className="text-[14px] text-[#666] mb-3">
                Normal/<Term term="Tatkaal">Tatkaal</Term> appointments opening
                time corresponding to each Passport Office. Check your regional{" "}
                <Term term="PSK">PSK</Term> timings.
              </p>
              <a
                href="#"
                className="text-[#005b9c] text-[14px] font-medium hover:underline"
              >
                Know More
              </a>
            </div>
            <div className="announcement-card">
              <h3 className="text-[18px] font-semibold text-[#191919] mb-2">
                Advisory for Indians Going Abroad
              </h3>
              <p className="text-[14px] text-[#666] mb-3">
                Advisory for Indian citizens going for job in a foreign country.{" "}
                <Term term="ECR">ECR</Term> category applicants must complete
                emigration check.
              </p>
              <a
                href="#"
                className="text-[#005b9c] text-[14px] font-medium hover:underline"
              >
                Know More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Helpdesk Section */}
      <div className="bg-linear-to-r from-[#0c1364] to-[#005b9c] text-white py-16">
        <div className="container text-center">
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-6 h-6 fill-[#f5dc98] text-[#f5dc98]" />
            ))}
          </div>
          <h2 className="text-[30px] mb-4">
            Benefiting citizens applying for Passport
          </h2>
          <p className="text-[18px] text-white/80 max-w-2xl mx-auto mb-4">
            Simplifying the process of getting a Passport. Making sure that each
            applicant is issued a Passport in a seamless and timely manner.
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

      {/* Common Terms - Now with clickable Terms */}
      <div className="py-12 bg-gray-50">
        <div className="container">
          <h2 className="text-[30px] text-center text-[#0c1364] mb-2">
            Common Terms Explained
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Click any highlighted term anywhere on this site for instant
            explanation
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="hover-card cursor-pointer" onClick={() => {}}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="PSK">PSK</Term> /{" "}
                    <Term term="POPSK">POPSK</Term>
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Government centers where you visit for document verification
                    and biometric capture.
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="Tatkaal">Tatkaal</Term> Service
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Urgent/Express service - get your passport in 1-3 days for
                    ₹2,000 extra.
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="ARN">ARN</Term>
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Your unique tracking number received after payment. Save it!
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="ECR">ECR</Term> /{" "}
                    <Term term="Non-ECR">Non-ECR</Term>
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Passport category based on education level. Determines
                    emigration clearance needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="Police Verification">Police Verification</Term>
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Background check at your address. Officer may visit after
                    you apply.
                  </p>
                </div>
              </div>
            </div>

            <div className="hover-card cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#005b9c]/10 rounded-lg flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#191919] mb-1">
                    <Term term="Biometric">Biometric</Term> Data
                  </h3>
                  <p className="text-[14px] text-[#666]">
                    Your fingerprints and photo captured at PSK for identity
                    verification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            💡 <strong>Tip:</strong> Whenever you see a{" "}
            <span className="border-b border-dashed border-[#005b9c] text-[#005b9c]">
              underlined term
            </span>
            , hover or click for instant explanation
          </p>
        </div>
      </div>
    </div>
  );
}
