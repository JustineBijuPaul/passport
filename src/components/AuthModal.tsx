import { useState, useEffect } from 'react';
import { X, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultView?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, defaultView = 'login' }: AuthModalProps) {
  const { login } = useAuth();
  const [view, setView] = useState<'login' | 'register'>(defaultView);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    loginId: '',
    password: '',
    fullName: '',
    email: '',
    useEmailAsLogin: 'yes',
    registrationType: 'passport-office'
  });

  useEffect(() => {
    if (defaultView !== view) {
      setView(defaultView);
    }
  }, [defaultView]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'loginId':
      case 'email':
        if (!value) return 'This field is required';
        if (!validateEmail(value)) return 'Please enter a valid email address';
        return '';
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return '';
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 3) return 'Name must be at least 3 characters';
        return '';
      default:
        return '';
    }
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
    // Clear field error on change
    if (fieldErrors[name]) {
      const error = validateField(name, value);
      setFieldErrors({ ...fieldErrors, [name]: error });
    }
  };

  const handleBlur = (name: string) => {
    const error = validateField(name, formData[name as keyof typeof formData]);
    setFieldErrors({ ...fieldErrors, [name]: error });
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Validate all fields
    const errors: Record<string, string> = {};
    if (view === 'login') {
      errors.loginId = validateField('loginId', formData.loginId);
      errors.password = validateField('password', formData.password);
    } else {
      errors.fullName = validateField('fullName', formData.fullName);
      errors.email = validateField('email', formData.email);
      errors.password = validateField('password', formData.password);
    }
    
    const hasErrors = Object.values(errors).some(err => err !== '');
    if (hasErrors) {
      setFieldErrors(errors);
      return;
    }
    
    if (view === 'login') {
      const loginSuccess = login(formData.loginId, formData.password);
      if (loginSuccess) {
        setSuccess('✓ Login successful! Next step: Apply for your passport');
        // Store next action guidance in localStorage for persistent display
        localStorage.setItem('passportNextStep', JSON.stringify({
          step: 2,
          action: 'Fill Application Form',
          message: 'You are now logged in. Click "Apply for Passport" to start your application.'
        }));
        setTimeout(() => {
          onClose();
          setFormData({ ...formData, loginId: '', password: '' });
          setSuccess('');
        }, 2000);
      } else {
        setError('Invalid login credentials. Try: demo@passport.in / demo123');
      }
    } else {
      setSuccess('✓ Registration successful! Next step: Login with your credentials');
      setTimeout(() => {
        setView('login');
        setSuccess('');
      }, 2000);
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
          {/* Progress Stepper */}
          <div className="mb-6">
            <div className="flex items-center justify-center gap-2">
              <div className={`flex items-center gap-2 ${view === 'login' ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  view === 'login' ? 'bg-[#005b9c] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className="text-sm font-medium">Login</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className={`flex items-center gap-2 ${view === 'register' ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  view === 'register' ? 'bg-[#005b9c] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className="text-sm font-medium">Register</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-2 opacity-40">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                  3
                </div>
                <span className="text-sm font-medium">Apply</span>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <p className="text-[14px] text-green-800">{success}</p>
            </div>
          )}

          {view === 'login' ? (
            // Login Form
            <form onSubmit={handleSubmit}>
              <h3 className="text-[20px] font-normal text-[#191919] mb-6">Login</h3>
              
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[14px] text-red-800">{error}</p>
                    <p className="text-[12px] text-red-600 mt-1">
                      <strong>Demo Accounts:</strong><br />
                      • demo@passport.in / demo123<br />
                      • test@passport.in / test123<br />
                      • user@passport.in / user123
                    </p>
                  </div>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Login ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.loginId}
                    onChange={(e) => handleInputChange('loginId', e.target.value)}
                    onBlur={() => handleBlur('loginId')}
                    className={`w-full px-4 py-3 bg-[#f6f6f6] border rounded text-[14px] focus:outline-none ${
                      fieldErrors.loginId ? 'border-red-500 focus:border-red-500' : 'border-[#ccc] focus:border-[#005b9c]'
                    }`}
                    maxLength={35}
                  />
                  {fieldErrors.loginId && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {fieldErrors.loginId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    onBlur={() => handleBlur('password')}
                    className={`w-full px-4 py-3 bg-[#f6f6f6] border rounded text-[14px] focus:outline-none ${
                      fieldErrors.password ? 'border-red-500 focus:border-red-500' : 'border-[#ccc] focus:border-[#005b9c]'
                    }`}
                    maxLength={14}
                  />
                  {fieldErrors.password && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {fieldErrors.password}
                    </p>
                  )}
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
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    className={`w-full px-4 py-3 bg-[#f6f6f6] border rounded text-[14px] focus:outline-none ${
                      fieldErrors.fullName ? 'border-red-500 focus:border-red-500' : 'border-[#ccc] focus:border-[#005b9c]'
                    }`}
                    maxLength={45}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[14px] text-[#191919] mb-1">
                    Email ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={`w-full px-4 py-3 bg-[#f6f6f6] border rounded text-[14px] focus:outline-none ${
                      fieldErrors.email ? 'border-red-500 focus:border-red-500' : 'border-[#ccc] focus:border-[#005b9c]'
                    }`}
                    maxLength={35}
                  />
                  {fieldErrors.email && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {fieldErrors.email}
                    </p>
                  )}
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
