import { X, UserPlus, LogIn, FileText, ArrowRight } from 'lucide-react';

interface WelcomeGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPath: (path: 'new' | 'returning') => void;
}

export default function WelcomeGuide({ isOpen, onClose, onSelectPath }: WelcomeGuideProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-[#0c1364]">Welcome to Passport Seva</h2>
            <p className="text-sm text-gray-600 mt-1">Let's help you get started with your passport application</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#0c1364] mb-4">Choose Your Path</h3>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* New User Path */}
            <button
              onClick={() => onSelectPath('new')}
              className="border-2 border-[#005b9c] rounded-lg p-6 hover:bg-blue-50 transition-colors text-left group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#005b9c] text-white flex items-center justify-center">
                  <UserPlus className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold text-[#0c1364]">I'm a New User</h4>
              </div>
              
              <p className="text-gray-700 mb-4">First time applying for a passport or don't have an account</p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">1</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Create Account</p>
                    <p className="text-sm text-gray-600">Register with your email and mobile number</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">2</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Verify Identity</p>
                    <p className="text-sm text-gray-600">Confirm your email and mobile via OTP</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">3</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Apply for Passport</p>
                    <p className="text-sm text-gray-600">Fill application form and book appointment</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center text-[#005b9c] font-medium group-hover:gap-3 gap-2 transition-all">
                Get Started <ArrowRight className="w-4 h-4" />
              </div>
            </button>

            {/* Returning User Path */}
            <button
              onClick={() => onSelectPath('returning')}
              className="border-2 border-[#005b9c] rounded-lg p-6 hover:bg-blue-50 transition-colors text-left group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#005b9c] text-white flex items-center justify-center">
                  <LogIn className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold text-[#0c1364]">I Have an Account</h4>
              </div>
              
              <p className="text-gray-700 mb-4">Already registered or have a passport</p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">1</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Login</p>
                    <p className="text-sm text-gray-600">Sign in with your registered email</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">2</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Choose Service</p>
                    <p className="text-sm text-gray-600">New passport, renewal, or track application</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5dc98] text-[#0c1364] flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5">3</div>
                  <div>
                    <p className="font-medium text-[#0c1364]">Complete Process</p>
                    <p className="text-sm text-gray-600">Submit form and schedule appointment</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center text-[#005b9c] font-medium group-hover:gap-3 gap-2 transition-all">
                Login Now <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* Important Information */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
            <div className="flex gap-3">
              <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-amber-900 mb-2">Before You Begin</h5>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• Keep your <strong>Aadhaar card, proof of address, and date of birth proof</strong> ready</li>
                  <li>• Have a <strong>recent passport-size photo</strong> in digital format</li>
                  <li>• Ensure you have a <strong>valid email and mobile number</strong></li>
                  <li>• The entire process takes approximately <strong>30-45 minutes</strong></li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600 mt-4">
            Need help? Visit our <a href="#" className="text-[#005b9c] hover:underline">Help Center</a> or call <strong>1800-258-1800</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
