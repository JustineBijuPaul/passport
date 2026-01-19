import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, FileText, MapPin, Upload, CheckCircle, AlertCircle, 
  ArrowRight, ArrowLeft, Camera, X, Info, Loader2
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Alert from '../components/ui/Alert';
import ApplicationJourney from '../components/ApplicationJourney';
import { Term } from '../components/TermExplainer';
import { useAuth } from '../contexts/AuthContext';

// Validation rules with specific requirements
const VALIDATION_RULES = {
  name: {
    minLength: 2,
    maxLength: 50,
    pattern: /^[A-Za-z\s]+$/,
    message: 'Only letters and spaces allowed (2-50 characters)'
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter a valid email address'
  },
  phone: {
    pattern: /^[6-9]\d{9}$/,
    message: 'Enter 10-digit mobile number starting with 6-9'
  },
  pincode: {
    pattern: /^\d{6}$/,
    message: 'Enter valid 6-digit PIN code'
  },
  aadhaar: {
    pattern: /^\d{12}$/,
    message: 'Enter valid 12-digit Aadhaar number'
  },
  dob: {
    minAge: 0,
    maxAge: 100,
    message: 'Enter valid date of birth'
  },
  photo: {
    maxSize: 1024 * 1024, // 1MB
    minWidth: 350,
    minHeight: 350,
    maxWidth: 1000,
    maxHeight: 1000,
    aspectRatio: 1, // Square
    allowedTypes: ['image/jpeg', 'image/jpg'],
    message: 'JPEG only, 350x350 to 1000x1000 pixels, max 1MB, white background'
  }
};

interface FormData {
  // Personal Details
  applicationType: 'fresh' | 'reissue';
  serviceType: 'normal' | 'tatkaal';
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  fatherName: string;
  motherName: string;
  // Contact Details
  email: string;
  phone: string;
  emergencyContact: string;
  // Address
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  // Documents
  aadhaarNumber: string;
  panNumber: string;
  // Education (for ECR status)
  educationLevel: string;
  // Photo
  photoFile: File | null;
  photoPreview: string;
}

interface FieldError {
  message: string;
  type: 'error' | 'warning' | 'info';
}

interface FormErrors {
  [key: string]: FieldError | undefined;
}

const INITIAL_FORM_DATA: FormData = {
  applicationType: 'fresh',
  serviceType: 'normal',
  firstName: '',
  lastName: '',
  dob: '',
  gender: '',
  maritalStatus: '',
  fatherName: '',
  motherName: '',
  email: '',
  phone: '',
  emergencyContact: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  pincode: '',
  aadhaarNumber: '',
  panNumber: '',
  educationLevel: '',
  photoFile: null,
  photoPreview: ''
};

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh'
];

export default function ApplicationPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [isValidating, setIsValidating] = useState(false);
  const [stepValidation, setStepValidation] = useState<{ [key: number]: boolean }>({});

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Pre-fill email from user data
  useEffect(() => {
    if (user?.email) {
      setFormData(prev => ({ ...prev, email: user.email }));
    }
  }, [user]);

  // Real-time validation function
  const validateField = useCallback((name: string, value: string | File | null): FieldError | undefined => {
    switch (name) {
      case 'firstName':
      case 'lastName':
      case 'fatherName':
      case 'motherName':
        if (!value || (typeof value === 'string' && value.trim().length === 0)) {
          return { message: 'This field is required', type: 'error' };
        }
        if (typeof value === 'string') {
          if (value.length < VALIDATION_RULES.name.minLength) {
            return { message: `Minimum ${VALIDATION_RULES.name.minLength} characters required`, type: 'error' };
          }
          if (value.length > VALIDATION_RULES.name.maxLength) {
            return { message: `Maximum ${VALIDATION_RULES.name.maxLength} characters allowed`, type: 'error' };
          }
          if (!VALIDATION_RULES.name.pattern.test(value)) {
            return { message: VALIDATION_RULES.name.message, type: 'error' };
          }
        }
        return undefined;

      case 'email':
        if (!value) return { message: 'Email is required', type: 'error' };
        if (typeof value === 'string' && !VALIDATION_RULES.email.pattern.test(value)) {
          return { message: VALIDATION_RULES.email.message, type: 'error' };
        }
        return undefined;

      case 'phone':
      case 'emergencyContact':
        if (!value) return { message: 'Phone number is required', type: 'error' };
        if (typeof value === 'string' && !VALIDATION_RULES.phone.pattern.test(value)) {
          return { message: VALIDATION_RULES.phone.message, type: 'error' };
        }
        if (name === 'emergencyContact' && value === formData.phone) {
          return { message: 'Emergency contact must be different from primary phone', type: 'warning' };
        }
        return undefined;

      case 'dob':
        if (!value) return { message: 'Date of birth is required', type: 'error' };
        if (typeof value === 'string') {
          const birthDate = new Date(value);
          const today = new Date();
          const age = today.getFullYear() - birthDate.getFullYear();
          
          if (birthDate > today) {
            return { message: 'Date of birth cannot be in the future', type: 'error' };
          }
          if (age > 100) {
            return { message: 'Please verify your date of birth', type: 'warning' };
          }
          if (age < 18) {
            return { message: 'Applicants under 18 need parent/guardian consent', type: 'info' };
          }
        }
        return undefined;

      case 'gender':
        if (!value) return { message: 'Please select your gender', type: 'error' };
        return undefined;

      case 'maritalStatus':
        if (!value) return { message: 'Please select marital status', type: 'error' };
        return undefined;

      case 'addressLine1':
        if (!value) return { message: 'Address is required', type: 'error' };
        if (typeof value === 'string' && value.length < 10) {
          return { message: 'Please enter complete address (min 10 characters)', type: 'error' };
        }
        return undefined;

      case 'city':
        if (!value) return { message: 'City is required', type: 'error' };
        return undefined;

      case 'state':
        if (!value) return { message: 'Please select your state', type: 'error' };
        return undefined;

      case 'pincode':
        if (!value) return { message: 'PIN code is required', type: 'error' };
        if (typeof value === 'string' && !VALIDATION_RULES.pincode.pattern.test(value)) {
          return { message: VALIDATION_RULES.pincode.message, type: 'error' };
        }
        return undefined;

      case 'aadhaarNumber':
        if (!value) return { message: 'Aadhaar number is required', type: 'error' };
        if (typeof value === 'string') {
          const cleaned = value.replace(/\s/g, '');
          if (!VALIDATION_RULES.aadhaar.pattern.test(cleaned)) {
            return { message: VALIDATION_RULES.aadhaar.message, type: 'error' };
          }
        }
        return undefined;

      case 'educationLevel':
        if (!value) return { message: 'Please select education level', type: 'error' };
        if (value === 'below10') {
          return { 
            message: 'You will be issued ECR category passport requiring emigration clearance for certain countries', 
            type: 'info' 
          };
        }
        return undefined;

      default:
        return undefined;
    }
  }, [formData.phone]);

  // Validate photo file
  const validatePhoto = useCallback(async (file: File): Promise<FieldError | undefined> => {
    // Check file type
    if (!VALIDATION_RULES.photo.allowedTypes.includes(file.type)) {
      return { message: 'Only JPEG/JPG images are allowed', type: 'error' };
    }

    // Check file size
    if (file.size > VALIDATION_RULES.photo.maxSize) {
      return { message: `File size must be less than ${VALIDATION_RULES.photo.maxSize / 1024 / 1024}MB`, type: 'error' };
    }

    // Check dimensions
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(img.src);
        
        if (img.width < VALIDATION_RULES.photo.minWidth || img.height < VALIDATION_RULES.photo.minHeight) {
          resolve({ message: `Image too small. Minimum ${VALIDATION_RULES.photo.minWidth}x${VALIDATION_RULES.photo.minHeight} pixels`, type: 'error' });
          return;
        }
        
        if (img.width > VALIDATION_RULES.photo.maxWidth || img.height > VALIDATION_RULES.photo.maxHeight) {
          resolve({ message: `Image too large. Maximum ${VALIDATION_RULES.photo.maxWidth}x${VALIDATION_RULES.photo.maxHeight} pixels`, type: 'error' });
          return;
        }

        const aspectRatio = img.width / img.height;
        if (Math.abs(aspectRatio - VALIDATION_RULES.photo.aspectRatio) > 0.1) {
          resolve({ message: 'Photo should be square (1:1 aspect ratio)', type: 'warning' });
          return;
        }

        resolve(undefined);
      };
      img.onerror = () => {
        resolve({ message: 'Could not read image file', type: 'error' });
      };
      img.src = URL.createObjectURL(file);
    });
  }, []);

  // Handle input change with real-time validation
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Mark field as touched
    setTouched(prev => new Set(prev).add(name));
    
    // Validate on change
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [validateField]);

  // Handle blur with validation
  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => new Set(prev).add(name));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [validateField]);

  // Handle photo upload
  const handlePhotoUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsValidating(true);
    setTouched(prev => new Set(prev).add('photoFile'));

    const error = await validatePhoto(file);
    
    if (error?.type === 'error') {
      setErrors(prev => ({ ...prev, photoFile: error }));
      setFormData(prev => ({ ...prev, photoFile: null, photoPreview: '' }));
    } else {
      setErrors(prev => ({ ...prev, photoFile: error }));
      const preview = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, photoFile: file, photoPreview: preview }));
    }
    
    setIsValidating(false);
  }, [validatePhoto]);

  // Remove photo
  const handleRemovePhoto = useCallback(() => {
    if (formData.photoPreview) {
      URL.revokeObjectURL(formData.photoPreview);
    }
    setFormData(prev => ({ ...prev, photoFile: null, photoPreview: '' }));
    setErrors(prev => ({ ...prev, photoFile: undefined }));
  }, [formData.photoPreview]);

  // Validate entire step
  const validateStep = useCallback((step: number): boolean => {
    const fieldsPerStep: { [key: number]: string[] } = {
      1: ['applicationType', 'serviceType', 'firstName', 'lastName', 'dob', 'gender', 'maritalStatus', 'fatherName', 'motherName'],
      2: ['email', 'phone', 'emergencyContact', 'addressLine1', 'city', 'state', 'pincode'],
      3: ['aadhaarNumber', 'educationLevel'],
      4: ['photoFile']
    };

    const fields = fieldsPerStep[step] || [];
    let isValid = true;
    const newErrors: FormErrors = {};

    fields.forEach(field => {
      const value = formData[field as keyof FormData];
      const error = validateField(field, value as string | File | null);
      if (error?.type === 'error') {
        isValid = false;
      }
      newErrors[field] = error;
    });

    // Special handling for photo
    if (step === 4 && !formData.photoFile) {
      newErrors.photoFile = { message: 'Please upload a passport photo', type: 'error' };
      isValid = false;
    }

    setErrors(prev => ({ ...prev, ...newErrors }));
    setStepValidation(prev => ({ ...prev, [step]: isValid }));
    
    // Mark all fields in step as touched
    fields.forEach(field => setTouched(prev => new Set(prev).add(field)));

    return isValid;
  }, [formData, validateField]);

  // Navigate to next step
  const handleNextStep = useCallback(() => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
      window.scrollTo(0, 0);
    }
  }, [currentStep, validateStep]);

  // Navigate to previous step
  const handlePrevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  }, []);

  // Submit form
  const handleSubmit = useCallback(() => {
    // Validate all steps
    let allValid = true;
    for (let step = 1; step <= 4; step++) {
      if (!validateStep(step)) {
        allValid = false;
        setCurrentStep(step);
        break;
      }
    }

    if (allValid) {
      // Save form data and navigate to payment
      localStorage.setItem('passportApplication', JSON.stringify({
        ...formData,
        photoFile: null,
        submittedAt: new Date().toISOString()
      }));
      localStorage.setItem('passportNextStep', JSON.stringify({
        step: 3,
        action: 'Pay Application Fees',
        message: 'Your application has been saved. Proceed to payment to complete submission.'
      }));
      navigate('/appointments');
    }
  }, [formData, validateStep, navigate]);

  // Render field with validation UI
  const renderField = (
    name: string,
    label: string,
    type: string = 'text',
    options?: { value: string; label: string }[],
    placeholder?: string,
    helpText?: string
  ) => {
    const error = errors[name];
    const isTouched = touched.has(name);
    const value = formData[name as keyof FormData] as string;

    return (
      <div className="space-y-1">
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
          {label} <span className="text-red-500">*</span>
        </label>
        
        {type === 'select' && options ? (
          <select
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              isTouched && error?.type === 'error'
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : isTouched && error?.type === 'warning'
                ? 'border-amber-500 focus:ring-amber-200 bg-amber-50'
                : isTouched && !error
                ? 'border-green-500 focus:ring-green-200 bg-green-50'
                : 'border-gray-300 focus:ring-blue-200'
            }`}
          >
            <option value="">Select {label.toLowerCase()}</option>
            {options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={placeholder}
            className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              isTouched && error?.type === 'error'
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : isTouched && error?.type === 'warning'
                ? 'border-amber-500 focus:ring-amber-200 bg-amber-50'
                : isTouched && !error
                ? 'border-green-500 focus:ring-green-200 bg-green-50'
                : 'border-gray-300 focus:ring-blue-200'
            }`}
          />
        )}

        {/* Validation feedback */}
        {isTouched && error && (
          <div className={`flex items-start gap-2 text-sm mt-1 ${
            error.type === 'error' ? 'text-red-600' : 
            error.type === 'warning' ? 'text-amber-600' : 'text-blue-600'
          }`}>
            {error.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : error.type === 'warning' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{error.message}</span>
          </div>
        )}

        {/* Success indicator */}
        {isTouched && !error && value && (
          <div className="flex items-center gap-2 text-sm text-green-600 mt-1">
            <CheckCircle className="w-4 h-4" />
            <span>Looks good!</span>
          </div>
        )}

        {/* Help text */}
        {helpText && !error && (
          <p className="text-xs text-gray-500 mt-1">{helpText}</p>
        )}
      </div>
    );
  };

  // Calculate step completion
  const getStepStatus = (step: number) => {
    if (step < currentStep) return stepValidation[step] ? 'completed' : 'error';
    if (step === currentStep) return 'current';
    return 'upcoming';
  };

  const steps = [
    { number: 1, title: 'Personal Details', icon: User },
    { number: 2, title: 'Contact & Address', icon: MapPin },
    { number: 3, title: 'Documents', icon: FileText },
    { number: 4, title: 'Photo Upload', icon: Camera },
    { number: 5, title: 'Review & Submit', icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-4 md:py-8">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Main Form */}
            <div className="lg:col-span-3">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Passport Application Form</h1>
              <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
                Fill in your details carefully. All fields marked with <span className="text-red-500">*</span> are required.
              </p>

              {/* Step Progress */}
              <div className="mb-6 md:mb-8">
                <div className="overflow-x-auto pb-2 -mx-2 px-2">
                  <div className="flex items-center justify-between min-w-max md:min-w-0 mb-4">
                    {steps.map((step, index) => {
                      const status = getStepStatus(step.number);
                      const Icon = step.icon;
                      
                      return (
                        <div key={step.number} className="flex items-center">
                          <div 
                            className={`flex flex-col items-center cursor-pointer`}
                            onClick={() => step.number < currentStep && setCurrentStep(step.number)}
                          >
                            <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all ${
                            status === 'completed' 
                              ? 'bg-green-500 text-white' 
                              : status === 'error'
                              ? 'bg-red-500 text-white'
                              : status === 'current'
                              ? 'bg-[#005b9c] text-white ring-4 ring-blue-100'
                              : 'bg-gray-200 text-gray-500'
                          }`}>
                            {status === 'completed' ? (
                              <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                            ) : status === 'error' ? (
                              <AlertCircle className="w-4 h-4 md:w-5 md:h-5" />
                            ) : (
                              <Icon className="w-4 h-4 md:w-5 md:h-5" />
                            )}
                          </div>
                          <span className={`text-[10px] md:text-xs mt-1 text-center max-w-16 md:max-w-20 ${
                            status === 'current' ? 'text-[#005b9c] font-semibold' : 
                            status === 'completed' ? 'text-green-600' :
                            status === 'error' ? 'text-red-600' : 'text-gray-500'
                          }`}>
                            {step.title}
                          </span>
                        </div>
                        {index < steps.length - 1 && (
                          <div className={`w-8 md:w-12 h-0.5 mx-1 md:mx-2 ${
                            step.number < currentStep ? 
                              stepValidation[step.number] ? 'bg-green-500' : 'bg-red-300'
                            : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
                
                {/* Progress bar */}
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-linear-to-r from-[#005b9c] to-green-500 transition-all duration-300"
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Personal Details */}
              {currentStep === 1 && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-[#005b9c]" />
                      Personal Details
                    </CardTitle>
                    <CardDescription>
                      Enter your personal information exactly as it should appear on your passport
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Application Type Selection */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Application Type <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3">
                          {[
                            { value: 'fresh', label: 'Fresh Passport' },
                            { value: 'reissue', label: 'Re-issue' }
                          ].map(opt => (
                            <label key={opt.value} className={`flex-1 p-3 md:p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              formData.applicationType === opt.value 
                                ? 'border-[#005b9c] bg-blue-50' 
                                : 'border-gray-200 hover:border-gray-300'
                            }`}>
                              <input
                                type="radio"
                                name="applicationType"
                                value={opt.value}
                                checked={formData.applicationType === opt.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <div className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded-full border-2 ${
                                  formData.applicationType === opt.value 
                                    ? 'border-[#005b9c] bg-[#005b9c]' 
                                    : 'border-gray-400'
                                }`}>
                                  {formData.applicationType === opt.value && (
                                    <div className="w-full h-full rounded-full bg-white scale-50" />
                                  )}
                                </div>
                                <span className="font-medium">{opt.label}</span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Service Type <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3">
                          {[
                            { value: 'normal', label: 'Normal', desc: '15-30 days' },
                            { value: 'tatkaal', label: 'Tatkaal', desc: '1-3 days' }
                          ].map(opt => (
                            <label key={opt.value} className={`flex-1 p-3 md:p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              formData.serviceType === opt.value 
                                ? 'border-[#005b9c] bg-blue-50' 
                                : 'border-gray-200 hover:border-gray-300'
                            }`}>
                              <input
                                type="radio"
                                name="serviceType"
                                value={opt.value}
                                checked={formData.serviceType === opt.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <div className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded-full border-2 ${
                                  formData.serviceType === opt.value 
                                    ? 'border-[#005b9c] bg-[#005b9c]' 
                                    : 'border-gray-400'
                                }`}>
                                  {formData.serviceType === opt.value && (
                                    <div className="w-full h-full rounded-full bg-white scale-50" />
                                  )}
                                </div>
                                <div>
                                  <span className="font-medium">
                                    {opt.value === 'tatkaal' ? (
                                      <Term term="Tatkaal">{opt.label}</Term>
                                    ) : opt.label}
                                  </span>
                                  <p className="text-xs text-gray-500">{opt.desc}</p>
                                </div>
                              </div>
                            </label>
                          ))}
                        </div>
                        {formData.serviceType === 'tatkaal' && (
                          <Alert type="warning" className="mt-2">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm">Tatkaal service costs ₹2,000 extra and requires additional documents</span>
                          </Alert>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {renderField('firstName', 'First Name', 'text', undefined, 'As per Aadhaar', 'Enter exactly as on your Aadhaar card')}
                      {renderField('lastName', 'Last Name', 'text', undefined, 'As per Aadhaar')}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      {renderField('dob', 'Date of Birth', 'date')}
                      {renderField('gender', 'Gender', 'select', [
                        { value: 'male', label: 'Male' },
                        { value: 'female', label: 'Female' },
                        { value: 'other', label: 'Other' }
                      ])}
                      {renderField('maritalStatus', 'Marital Status', 'select', [
                        { value: 'single', label: 'Single' },
                        { value: 'married', label: 'Married' },
                        { value: 'divorced', label: 'Divorced' },
                        { value: 'widowed', label: 'Widowed' }
                      ])}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {renderField('fatherName', "Father's Name", 'text', undefined, 'Full name')}
                      {renderField('motherName', "Mother's Name", 'text', undefined, 'Full name')}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Contact & Address */}
              {currentStep === 2 && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#005b9c]" />
                      Contact & Address Details
                    </CardTitle>
                    <CardDescription>
                      Your current address where <Term term="Police Verification">police verification</Term> will be conducted
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {renderField('email', 'Email Address', 'email', undefined, 'name@example.com')}
                      {renderField('phone', 'Mobile Number', 'tel', undefined, '9876543210', 'Will receive OTPs and updates')}
                    </div>

                    {renderField('emergencyContact', 'Emergency Contact', 'tel', undefined, 'Different from primary number')}

                    <hr className="my-4" />

                    {renderField('addressLine1', 'Address Line 1', 'text', undefined, 'House/Flat No., Building Name, Street')}
                    {renderField('addressLine2', 'Address Line 2 (Optional)', 'text', undefined, 'Landmark, Area')}

                    <div className="grid md:grid-cols-3 gap-4">
                      {renderField('city', 'City', 'text', undefined, 'Mumbai')}
                      {renderField('state', 'State', 'select', STATES.map(s => ({ value: s, label: s })))}
                      {renderField('pincode', 'PIN Code', 'text', undefined, '400001')}
                    </div>

                    <Alert type="info">
                      <Info className="w-4 h-4" />
                      <div className="text-sm">
                        <strong>Important:</strong> A police officer will visit this address for verification. 
                        Ensure someone is available during 9 AM - 6 PM on weekdays.
                      </div>
                    </Alert>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Documents */}
              {currentStep === 3 && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#005b9c]" />
                      Document Details
                    </CardTitle>
                    <CardDescription>
                      Enter your document numbers for verification
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {renderField('aadhaarNumber', 'Aadhaar Number', 'text', undefined, '1234 5678 9012', 'Your 12-digit Aadhaar number')}
                    
                    <div>
                      <label htmlFor="panNumber" className="block text-sm font-medium text-gray-700">
                        PAN Number (Optional)
                      </label>
                      <input
                        type="text"
                        id="panNumber"
                        name="panNumber"
                        value={formData.panNumber}
                        onChange={handleChange}
                        placeholder="ABCDE1234F"
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                      />
                      <p className="text-xs text-gray-500 mt-1">Recommended for faster processing</p>
                    </div>

                    {renderField('educationLevel', 'Highest Education', 'select', [
                      { value: 'below10', label: 'Below 10th Standard' },
                      { value: '10th', label: '10th Standard (Matric/SSC)' },
                      { value: '12th', label: '12th Standard (Intermediate/HSC)' },
                      { value: 'graduate', label: 'Graduate' },
                      { value: 'postgraduate', label: 'Post Graduate' },
                      { value: 'professional', label: 'Professional Degree' }
                    ])}

                    <Alert type="info">
                      <Info className="w-4 h-4" />
                      <div className="text-sm">
                        <strong><Term term="ECR">ECR</Term> Status:</strong> Applicants with 10th standard or higher education 
                        qualify for <Term term="Non-ECR">Non-ECR</Term> category and don't need emigration clearance.
                      </div>
                    </Alert>
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Photo Upload */}
              {currentStep === 4 && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="w-5 h-5 text-[#005b9c]" />
                      Passport Photo Upload
                    </CardTitle>
                    <CardDescription>
                      Upload a recent passport-size photograph meeting official specifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Photo Requirements */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-[#0c1364] mb-2">Photo Requirements</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Format: JPEG/JPG only
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Size: 350x350 to 1000x1000 pixels (square)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          File size: Maximum 1MB
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Background: Plain white or off-white
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Face: 70-80% of frame, both ears visible
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Expression: Neutral, mouth closed
                        </li>
                      </ul>
                    </div>

                    {/* Upload Area */}
                    <div className="space-y-4">
                      {formData.photoPreview ? (
                        <div className="relative max-w-62.5 sm:max-w-xs mx-auto">
                          <img 
                            src={formData.photoPreview} 
                            alt="Preview" 
                            className="w-full rounded-lg border-2 border-gray-200"
                          />
                          <button
                            onClick={handleRemovePhoto}
                            className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                          >
                            <X className="w-5 h-5" />
                          </button>
                          
                          {errors.photoFile && (
                            <div className={`mt-2 p-2 rounded text-sm flex items-center gap-2 ${
                              errors.photoFile.type === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                            }`}>
                              {errors.photoFile.type === 'warning' ? (
                                <AlertCircle className="w-4 h-4" />
                              ) : (
                                <CheckCircle className="w-4 h-4" />
                              )}
                              {errors.photoFile.message}
                            </div>
                          )}
                          
                          {!errors.photoFile && (
                            <div className="mt-2 p-2 bg-green-100 rounded text-sm flex items-center gap-2 text-green-700">
                              <CheckCircle className="w-4 h-4" />
                              Photo uploaded successfully!
                            </div>
                          )}
                        </div>
                      ) : (
                        <label className="block cursor-pointer">
                          <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                            errors.photoFile?.type === 'error' 
                              ? 'border-red-400 bg-red-50' 
                              : 'border-gray-300 hover:border-[#005b9c] hover:bg-blue-50'
                          }`}>
                            {isValidating ? (
                              <Loader2 className="w-12 h-12 mx-auto text-[#005b9c] animate-spin" />
                            ) : (
                              <Upload className="w-12 h-12 mx-auto text-gray-400" />
                            )}
                            <p className="mt-2 text-sm text-gray-600">
                              {isValidating ? 'Validating photo...' : 'Click to upload or drag and drop'}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">JPEG only, max 1MB, square format</p>
                          </div>
                          <input
                            type="file"
                            accept="image/jpeg,image/jpg"
                            onChange={handlePhotoUpload}
                            className="hidden"
                            disabled={isValidating}
                          />
                        </label>
                      )}

                      {errors.photoFile?.type === 'error' && (
                        <Alert type="error">
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.photoFile.message}</span>
                        </Alert>
                      )}
                    </div>

                    {/* Sample Photos */}
                    <div className="bg-gray-50 rounded-lg p-3 md:p-4">
                      <h4 className="font-semibold text-gray-700 mb-3 text-sm md:text-base">Photo Examples</h4>
                      <div className="grid grid-cols-3 gap-2 md:gap-4">
                        <div className="text-center">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-green-100 rounded-lg flex items-center justify-center border-2 border-green-500">
                            <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                          </div>
                          <p className="text-xs text-green-600 mt-1">Correct</p>
                        </div>
                        <div className="text-center">
                          <div className="w-20 h-20 mx-auto bg-red-100 rounded-lg flex items-center justify-center border-2 border-red-500">
                            <X className="w-8 h-8 text-red-600" />
                          </div>
                          <p className="text-xs text-red-600 mt-1">Too dark</p>
                        </div>
                        <div className="text-center">
                          <div className="w-20 h-20 mx-auto bg-red-100 rounded-lg flex items-center justify-center border-2 border-red-500">
                            <X className="w-8 h-8 text-red-600" />
                          </div>
                          <p className="text-xs text-red-600 mt-1">Face too small</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 5: Review */}
              {currentStep === 5 && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#005b9c]" />
                      Review Your Application
                    </CardTitle>
                    <CardDescription>
                      Please verify all information before submitting
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Summary Sections */}
                    <div className="space-y-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Personal Details</h4>
                        <dl className="grid grid-cols-2 gap-2 text-sm">
                          <dt className="text-gray-500">Name:</dt>
                          <dd className="font-medium">{formData.firstName} {formData.lastName}</dd>
                          <dt className="text-gray-500">Date of Birth:</dt>
                          <dd className="font-medium">{formData.dob}</dd>
                          <dt className="text-gray-500">Gender:</dt>
                          <dd className="font-medium capitalize">{formData.gender}</dd>
                          <dt className="text-gray-500">Application Type:</dt>
                          <dd className="font-medium capitalize">{formData.applicationType}</dd>
                          <dt className="text-gray-500">Service Type:</dt>
                          <dd className="font-medium capitalize">{formData.serviceType}</dd>
                        </dl>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Contact & Address</h4>
                        <dl className="grid grid-cols-2 gap-2 text-sm">
                          <dt className="text-gray-500">Email:</dt>
                          <dd className="font-medium">{formData.email}</dd>
                          <dt className="text-gray-500">Phone:</dt>
                          <dd className="font-medium">{formData.phone}</dd>
                          <dt className="text-gray-500">Address:</dt>
                          <dd className="font-medium col-span-2">
                            {formData.addressLine1}, {formData.addressLine2 && `${formData.addressLine2}, `}
                            {formData.city}, {formData.state} - {formData.pincode}
                          </dd>
                        </dl>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Documents</h4>
                        <dl className="grid grid-cols-2 gap-2 text-sm">
                          <dt className="text-gray-500">Aadhaar:</dt>
                          <dd className="font-medium">{formData.aadhaarNumber.replace(/(\d{4})/g, '$1 ').trim()}</dd>
                          <dt className="text-gray-500">Education:</dt>
                          <dd className="font-medium capitalize">{formData.educationLevel}</dd>
                          <dt className="text-gray-500"><Term term="ECR">ECR</Term> Status:</dt>
                          <dd className="font-medium">
                            {formData.educationLevel === 'below10' ? (
                              <span className="text-amber-600">ECR (Emigration Check Required)</span>
                            ) : (
                              <span className="text-green-600">Non-ECR</span>
                            )}
                          </dd>
                        </dl>
                      </div>

                      {formData.photoPreview && (
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-700 mb-2">Photo</h4>
                          <img src={formData.photoPreview} alt="Passport Photo" className="w-24 h-24 rounded-lg object-cover" />
                        </div>
                      )}
                    </div>

                    {/* Fee Summary */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-[#0c1364] mb-2">Fee Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Application Fee (36 pages)</span>
                          <span>₹1,500</span>
                        </div>
                        {formData.serviceType === 'tatkaal' && (
                          <div className="flex justify-between text-amber-700">
                            <span><Term term="Tatkaal">Tatkaal</Term> Fee</span>
                            <span>₹2,000</span>
                          </div>
                        )}
                        <hr />
                        <div className="flex justify-between font-bold text-[#0c1364]">
                          <span>Total</span>
                          <span>₹{formData.serviceType === 'tatkaal' ? '3,500' : '1,500'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Declaration */}
                    <Alert type="warning">
                      <AlertCircle className="w-4 h-4" />
                      <div className="text-sm">
                        By submitting, I declare that all information provided is true and correct. 
                        I understand that providing false information is a punishable offense.
                      </div>
                    </Alert>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className="gap-2 w-full sm:w-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Back</span>
                </Button>

                {currentStep < 5 ? (
                  <Button onClick={handleNextStep} className="gap-2 w-full sm:w-auto">
                    <span className="hidden sm:inline">Next Step</span>
                    <span className="sm:hidden">Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="gap-2 bg-green-600 hover:bg-green-700 w-full sm:w-auto">
                    <CheckCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Submit & Proceed to Payment</span>
                    <span className="sm:hidden">Submit</span>
                  </Button>
                )}
              </div>
            </div>

            {/* Sidebar - Hidden on mobile, sticky on desktop */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-4 space-y-4">
                <ApplicationJourney variant="sidebar" currentStep={2} />

                {/* Validation Summary */}
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Form Status</h4>
                  <div className="space-y-2">
                    {steps.slice(0, -1).map(step => {
                      const status = getStepStatus(step.number);
                      return (
                        <div key={step.number} className="flex items-center gap-2 text-sm">
                          {status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : status === 'error' ? (
                            <AlertCircle className="w-4 h-4 text-red-500" />
                          ) : status === 'current' ? (
                            <div className="w-4 h-4 rounded-full bg-[#005b9c] animate-pulse" />
                          ) : (
                            <div className="w-4 h-4 rounded-full bg-gray-200" />
                          )}
                          <span className={
                            status === 'completed' ? 'text-green-700' :
                            status === 'error' ? 'text-red-700' :
                            status === 'current' ? 'text-[#005b9c] font-medium' :
                            'text-gray-400'
                          }>{step.title}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Help Box */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <h4 className="font-semibold text-amber-900 mb-2">💡 Need Help?</h4>
                  <p className="text-sm text-amber-800">
                    Click any <span className="border-b border-dashed border-[#005b9c] text-[#005b9c]">underlined term</span> for 
                    instant explanation. Call 1800-258-1800 for assistance.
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
