import { CheckCircle, ArrowRight, User, FileText, CreditCard, Calendar, Building2, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Term } from './TermExplainer';

interface JourneyStep {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  status: 'completed' | 'current' | 'upcoming';
  details: string[];
  estimatedTime?: string;
}

interface ApplicationJourneyProps {
  currentStep?: number;
  variant?: 'full' | 'compact' | 'sidebar';
  onStepClick?: (stepId: number) => void;
}

export default function ApplicationJourney({ 
  currentStep = 1, 
  variant = 'full',
  onStepClick 
}: ApplicationJourneyProps) {
  const { isAuthenticated } = useAuth();

  // Determine actual current step based on auth state
  const effectiveCurrentStep = isAuthenticated ? Math.max(currentStep, 2) : 1;

  const journeySteps: JourneyStep[] = [
    {
      id: 1,
      title: 'Create Account',
      description: 'Register or login to Passport Seva',
      icon: User,
      status: effectiveCurrentStep > 1 ? 'completed' : effectiveCurrentStep === 1 ? 'current' : 'upcoming',
      details: [
        'Provide email and mobile number',
        'Create secure password',
        'Verify via OTP'
      ],
      estimatedTime: '2 mins'
    },
    {
      id: 2,
      title: 'Fill Application',
      description: 'Complete the online passport form',
      icon: FileText,
      status: effectiveCurrentStep > 2 ? 'completed' : effectiveCurrentStep === 2 ? 'current' : 'upcoming',
      details: [
        'Personal details (name, DOB, address)',
        'Family information',
        'Upload documents (Aadhaar, photo)',
        'Select passport type (Fresh/Re-issue)'
      ],
      estimatedTime: '15-20 mins'
    },
    {
      id: 3,
      title: 'Pay Fees',
      description: 'Online payment via cards/UPI/netbanking',
      icon: CreditCard,
      status: effectiveCurrentStep > 3 ? 'completed' : effectiveCurrentStep === 3 ? 'current' : 'upcoming',
      details: [
        'Normal: ₹1,500 (36 pages) / ₹2,000 (60 pages)',
        'Tatkaal: Additional ₹2,000',
        'Payment generates your ARN number'
      ],
      estimatedTime: '5 mins'
    },
    {
      id: 4,
      title: 'Book Appointment',
      description: 'Schedule PSK visit for verification',
      icon: Calendar,
      status: effectiveCurrentStep > 4 ? 'completed' : effectiveCurrentStep === 4 ? 'current' : 'upcoming',
      details: [
        'Select your nearest PSK/POPSK',
        'Choose available date and time slot',
        'Receive appointment confirmation'
      ],
      estimatedTime: '5 mins'
    },
    {
      id: 5,
      title: 'Visit PSK',
      description: 'Document verification & biometrics',
      icon: Building2,
      status: effectiveCurrentStep > 5 ? 'completed' : effectiveCurrentStep === 5 ? 'current' : 'upcoming',
      details: [
        'Bring original documents + photocopies',
        'Biometric capture (photo, fingerprints)',
        'Document verification by officer',
        'Police verification initiated'
      ],
      estimatedTime: '1-2 hours'
    },
    {
      id: 6,
      title: 'Receive Passport',
      description: 'Delivered to your address',
      icon: Package,
      status: effectiveCurrentStep > 6 ? 'completed' : effectiveCurrentStep === 6 ? 'current' : 'upcoming',
      details: [
        'Normal: 15-30 working days',
        'Tatkaal: 1-3 working days',
        'Track via ARN on portal',
        'Delivered by Speed Post'
      ]
    }
  ];

  if (variant === 'compact') {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-[#0c1364] mb-3">Your Application Journey</h3>
        <div className="flex items-center justify-between">
          {journeySteps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div 
                className={`flex flex-col items-center ${onStepClick ? 'cursor-pointer' : ''}`}
                onClick={() => onStepClick?.(step.id)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step.status === 'completed' 
                    ? 'bg-green-500 text-white' 
                    : step.status === 'current'
                    ? 'bg-[#005b9c] text-white ring-4 ring-blue-100'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <span className={`text-[10px] mt-1 max-w-15 text-center leading-tight ${
                  step.status === 'current' ? 'text-[#005b9c] font-semibold' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
              </div>
              {index < journeySteps.length - 1 && (
                <div className={`w-6 h-0.5 mx-1 ${
                  step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-[#0c1364] mb-4">Application Steps</h3>
        <div className="space-y-3">
          {journeySteps.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex items-start gap-3 ${onStepClick ? 'cursor-pointer hover:bg-white rounded-lg p-2 -m-2 transition-colors' : ''}`}
              onClick={() => onStepClick?.(step.id)}
            >
              <div className="relative">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step.status === 'completed' 
                    ? 'bg-green-500 text-white' 
                    : step.status === 'current'
                    ? 'bg-[#005b9c] text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step.status === 'completed' ? '✓' : step.id}
                </div>
                {index < journeySteps.length - 1 && (
                  <div className={`absolute top-7 left-1/2 -translate-x-1/2 w-0.5 h-6 ${
                    step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${
                  step.status === 'current' ? 'text-[#005b9c]' : step.status === 'completed' ? 'text-green-700' : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
                {step.status === 'current' && (
                  <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Full variant - detailed view
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-linear-to-r from-[#0c1364] to-[#005b9c] text-white p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-2">Complete Passport Application Journey</h2>
        <p className="text-white/80 text-xs md:text-sm">
          6 clear steps from registration to receiving your passport. We guide you through each step.
        </p>
      </div>
      
      <div className="p-4 md:p-6">
        {/* Progress bar */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs md:text-sm text-gray-600">Overall Progress</span>
            <span className="text-xs md:text-sm font-semibold text-[#005b9c]">
              Step {effectiveCurrentStep} of 6
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-linear-to-r from-green-500 to-[#005b9c] transition-all duration-500"
              style={{ width: `${((effectiveCurrentStep - 1) / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {journeySteps.map((step) => {
            const Icon = step.icon;
            const isExpanded = step.status === 'current';
            
            return (
              <div 
                key={step.id}
                className={`relative border rounded-xl transition-all ${
                  step.status === 'completed' 
                    ? 'border-green-200 bg-green-50/50' 
                    : step.status === 'current'
                    ? 'border-[#005b9c] bg-blue-50/50 ring-2 ring-blue-100'
                    : 'border-gray-200 bg-gray-50/50'
                }`}
              >
                <div 
                  className={`p-3 md:p-4 flex items-start gap-3 md:gap-4 ${onStepClick ? 'cursor-pointer' : ''}`}
                  onClick={() => onStepClick?.(step.id)}
                >
                  {/* Step indicator */}
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    step.status === 'completed' 
                      ? 'bg-green-500 text-white' 
                      : step.status === 'current'
                      ? 'bg-[#005b9c] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />
                    ) : (
                      <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] md:text-xs font-medium px-2 py-0.5 rounded-full ${
                        step.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : step.status === 'current'
                          ? 'bg-blue-100 text-[#005b9c]'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        Step {step.id}
                      </span>
                      {step.estimatedTime && (
                        <span className="text-[10px] md:text-xs text-gray-500">~{step.estimatedTime}</span>
                      )}
                      {step.status === 'completed' && (
                        <span className="text-[10px] md:text-xs text-green-600 font-medium">✓ Completed</span>
                      )}
                    </div>
                    
                    <h3 className={`font-semibold text-base md:text-lg ${
                      step.status === 'current' ? 'text-[#005b9c]' : 'text-[#191919]'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600">{step.description}</p>

                    {/* Expanded details for current step */}
                    {isExpanded && (
                      <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-gray-200">
                        <p className="text-[10px] md:text-xs font-semibold text-gray-500 uppercase mb-2">What you'll do:</p>
                        <ul className="space-y-1.5 md:space-y-2">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                              <ArrowRight className="w-4 h-4 text-[#005b9c] shrink-0 mt-0.5" />
                              <span>
                                {/* Add Term components for government terminology */}
                                {detail.includes('ARN') ? (
                                  <>Payment generates your <Term term="ARN">ARN number</Term></>
                                ) : detail.includes('Tatkaal') ? (
                                  <><Term term="Tatkaal">Tatkaal</Term>: Additional ₹2,000</>
                                ) : detail.includes('PSK/POPSK') ? (
                                  <>Select your nearest <Term term="PSK">PSK</Term>/<Term term="POPSK">POPSK</Term></>
                                ) : detail.includes('Biometric') ? (
                                  <><Term term="Biometric">Biometric</Term> capture (photo, fingerprints)</>
                                ) : detail.includes('Police verification') ? (
                                  <><Term term="Police Verification">Police verification</Term> initiated</>
                                ) : (
                                  detail
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                        
                        {step.id === effectiveCurrentStep && (
                          <button className="mt-4 w-full py-3 bg-[#005b9c] text-white rounded-lg font-semibold hover:bg-[#004a8c] transition-colors flex items-center justify-center gap-2">
                            Continue with {step.title}
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick reference */}
        <div className="mt-4 md:mt-6 p-3 md:p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <h4 className="font-semibold text-amber-900 mb-2 text-sm md:text-base">📋 Quick Reference</h4>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 text-xs md:text-sm text-amber-800">
            <div>
              <p><strong>Total Estimated Time:</strong> 30-45 mins online</p>
              <p><strong>Normal Processing:</strong> 15-30 working days</p>
            </div>
            <div>
              <p><strong><Term term="Tatkaal">Tatkaal</Term> Processing:</strong> 1-3 working days</p>
              <p><strong>Track Status:</strong> Use <Term term="ARN">ARN</Term> on portal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
