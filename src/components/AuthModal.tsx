import { useState } from 'react';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultView?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, defaultView = 'login' }: AuthModalProps) {
  const [view, setView] = useState<'login' | 'register'>(defaultView);
  const [formData, setFormData] = useState({
    loginId: '',
    password: '',
    fullName: '',
    email: '',
    useEmailAsLogin: 'yes',
    registrationType: 'passport-office'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to official passport India login/register
    if (view === 'login') {
      window.open('https://services2.passportindia.gov.in/forms/PreLogin', '_blank');
    } else {
      window.open('https://services2.passportindia.gov.in/forms/registration', '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div 
        className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <img 
              src="https://pspcdn.passportindia.gov.in/cdn/emblem_new.webp" 
              alt="Government Emblem" 
              className="h-12 w-8"
            />
            <div>
              <h2 className="text-[18px] font-bold text-[#0c1364]">Passport Seva</h2>
              <p className="text-[10px] text-[#191919]">Ministry of External Affairs, Government of India</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {view === 'login' ? (
            // Login Form
            <form onSubmit={handleSubmit}>
              <h3 className="text-[20px] font-normal text-[#191919] mb-6">Login</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Login ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.loginId}
                    onChange={(e) => setFormData({ ...formData, loginId: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                    maxLength={35}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                    maxLength={14}
                    required
                  />
                </div>

                <div>
                  <button
                    type="button"
                    className="text-[#005b9c] text-[14px] font-medium hover:underline"
                  >
                    Having Trouble Logging in?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded text-white font-medium text-[14px]"
                  style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 125, 197) 0%, rgb(113, 89, 177) 100%)' }}
                >
                  Continue
                </button>

                <div className="text-center text-[14px]">
                  <span className="text-[#191919]">First time user? </span>
                  <button
                    type="button"
                    onClick={() => setView('register')}
                    className="text-[#005b9c] font-medium hover:underline"
                  >
                    Register Now!
                  </button>
                </div>
              </div>
            </form>
          ) : (
            // Register Form
            <form onSubmit={handleSubmit}>
              <h3 className="text-[20px] font-normal text-[#191919] mb-4">User Registration</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] text-[#191919] mb-2">
                    Register to apply at <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[12px] text-[#666] mb-2">
                    (Select the 'CPV Delhi' to apply for Diplomatic/Official passport at Consular, Passport and Visa (CPV) division, Delhi.)
                  </p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="registrationType"
                        value="cpv-delhi"
                        checked={formData.registrationType === 'cpv-delhi'}
                        onChange={(e) => setFormData({ ...formData, registrationType: e.target.value })}
                        className="w-4 h-4"
                      />
                      <span className="text-[14px]">CPV Delhi</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="registrationType"
                        value="passport-office"
                        checked={formData.registrationType === 'passport-office'}
                        onChange={(e) => setFormData({ ...formData, registrationType: e.target.value })}
                        className="w-4 h-4"
                      />
                      <span className="text-[14px]">Passport Office</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[12px] text-[#666] mb-1">
                    (Initials and honorifics (e.g. Dr., Col.) are not allowed)
                  </p>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                    maxLength={45}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Email ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                    maxLength={35}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-2">
                    Do you want your Login Id to be same as E-mail Id? <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="useEmailAsLogin"
                        value="yes"
                        checked={formData.useEmailAsLogin === 'yes'}
                        onChange={(e) => setFormData({ ...formData, useEmailAsLogin: e.target.value })}
                        className="w-4 h-4"
                      />
                      <span className="text-[14px]">Yes</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="useEmailAsLogin"
                        value="no"
                        checked={formData.useEmailAsLogin === 'no'}
                        onChange={(e) => setFormData({ ...formData, useEmailAsLogin: e.target.value })}
                        className="w-4 h-4"
                      />
                      <span className="text-[14px]">No</span>
                    </label>
                  </div>
                </div>

                {formData.useEmailAsLogin === 'no' && (
                  <div>
                    <label className="block text-[14px] text-[#191919] mb-1">
                      Login ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 bg-[#f6f6f6] border border-[#ccc] rounded text-[14px] focus:outline-none focus:border-[#005b9c]"
                    maxLength={14}
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded text-white font-medium text-[14px]"
                    style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 125, 197) 0%, rgb(113, 89, 177) 100%)' }}
                  >
                    Sign Up
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        loginId: '',
                        password: '',
                        fullName: '',
                        email: '',
                        useEmailAsLogin: 'yes',
                        registrationType: 'passport-office'
                      });
                    }}
                    className="flex-1 py-3 rounded border border-[#005b9c] text-[#005b9c] font-medium text-[14px] hover:bg-gray-50"
                  >
                    Clear
                  </button>
                </div>

                <div className="text-center text-[14px]">
                  <span className="text-[#191919]">Already have an Account? </span>
                  <button
                    type="button"
                    onClick={() => setView('login')}
                    className="text-[#005b9c] font-medium hover:underline"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
