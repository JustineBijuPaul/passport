import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, Upload, X } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card, { CardContent } from '../components/ui/Card';
import Alert from '../components/ui/Alert';
import ProgressBar from '../components/ui/ProgressBar';
import Tooltip from '../components/ui/Tooltip';

interface FormData {
  // Personal Details
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  placeOfBirth: string;
  
  // Contact Details
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  
  // Documents
  proofOfIdentity: File | null;
  proofOfAddress: File | null;
  proofOfBirth: File | null;
  photo: File | null;
}

interface ValidationErrors {
  [key: string]: string;
}

const steps = [
  { id: 1, title: 'Personal Details', description: 'Basic information' },
  { id: 2, title: 'Contact Information', description: 'How to reach you' },
  { id: 3, title: 'Documents Upload', description: 'Required documents' },
  { id: 4, title: 'Review & Submit', description: 'Final verification' }
];

export default function NewApplicationPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    placeOfBirth: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    proofOfIdentity: null,
    proofOfAddress: null,
    proofOfBirth: null,
    photo: null
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());

  // Level 4 Fix: Inline validation with immediate feedback
  const validateField = (name: string, value: any): string => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value) return 'This field is required';
        if (value.length < 2) return 'Must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Only letters allowed';
        return '';
        
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        return '';
        
      case 'phone':
        if (!value) return 'Phone number is required';
        if (!/^[6-9]\d{9}$/.test(value)) return 'Invalid Indian mobile number';
        return '';
        
      case 'pincode':
        if (!value) return 'Pincode is required';
        if (!/^\d{6}$/.test(value)) return 'Must be 6 digits';
        return '';
        
      case 'dateOfBirth':
        if (!value) return 'Date of birth is required';
        const age = Math.floor((Date.now() - new Date(value).getTime()) / 31557600000);
        if (age < 0) return 'Date cannot be in the future';
        if (age < 1) return 'Applicant must be at least 1 year old';
        return '';
        
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate on change if field was touched
    if (touched.has(name)) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => new Set(prev).add(name));
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof FormData) => {
    const file = e.target.files?.[0] || null;
    
    if (file) {
      // Validate file
      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, [field]: 'File size must be less than 2MB' }));
        return;
      }
      
      if (!['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'].includes(file.type)) {
        setErrors(prev => ({ ...prev, [field]: 'Only JPG, PNG, or PDF files allowed' }));
        return;
      }
      
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    
    setFormData(prev => ({ ...prev, [field]: file }));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: ValidationErrors = {};
    
    if (step === 1) {
      ['firstName', 'lastName', 'dateOfBirth', 'gender', 'placeOfBirth'].forEach(field => {
        const error = validateField(field, formData[field as keyof FormData]);
        if (error) newErrors[field] = error;
      });
    } else if (step === 2) {
      ['email', 'phone', 'address', 'city', 'state', 'pincode'].forEach(field => {
        const error = validateField(field, formData[field as keyof FormData]);
        if (error) newErrors[field] = error;
      });
    } else if (step === 3) {
      if (!formData.proofOfIdentity) newErrors.proofOfIdentity = 'Identity proof is required';
      if (!formData.proofOfAddress) newErrors.proofOfAddress = 'Address proof is required';
      if (!formData.proofOfBirth) newErrors.proofOfBirth = 'Birth proof is required';
      if (!formData.photo) newErrors.photo = 'Photo is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Navigate to success page
    navigate('/application/success', { 
      state: { arn: 'AR' + Date.now().toString().slice(-10) }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">New Passport Application</h1>
            <p className="text-gray-600 mt-2">Complete all steps to submit your application</p>
          </div>

          {/* Progress Indicator - Level 2 Fix */}
          <ProgressBar steps={steps} currentStep={currentStep} />

          {/* Level 2 Fix: Clear feedback and guidance */}
          <Alert type="info" className="mb-6">
            <strong>Step {currentStep} of 4:</strong> {steps[currentStep - 1].description}
            <p className="mt-1 text-sm">All fields marked with * are required. Your progress is automatically saved.</p>
          </Alert>

          <Card>
            <CardContent className="p-8">
              {/* Step 1: Personal Details */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      Personal Details
                      <Tooltip content="Enter your name exactly as it appears in your birth certificate or school records">
                        <span />
                      </Tooltip>
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touched.has('firstName') ? errors.firstName : ''}
                      success={touched.has('firstName') && !errors.firstName && formData.firstName ? 'Looks good!' : ''}
                      required
                      placeholder="Enter your first name"
                    />

                    <Input
                      label="Middle Name"
                      name="middleName"
                      value={formData.middleName}
                      onChange={handleInputChange}
                      placeholder="Optional"
                    />
                  </div>

                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    error={touched.has('lastName') ? errors.lastName : ''}
                    success={touched.has('lastName') && !errors.lastName && formData.lastName ? 'Looks good!' : ''}
                    required
                    placeholder="Enter your last name"
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Input
                        type="date"
                        label="Date of Birth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={touched.has('dateOfBirth') ? errors.dateOfBirth : ''}
                        required
                        max={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <Input
                    label="Place of Birth"
                    name="placeOfBirth"
                    value={formData.placeOfBirth}
                    onChange={handleInputChange}
                    required
                    placeholder="City/Town, State"
                    helperText="Enter the city and state where you were born"
                  />
                </div>
              )}

              {/* Step 2: Contact Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      type="email"
                      label="Email Address"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touched.has('email') ? errors.email : ''}
                      success={touched.has('email') && !errors.email && formData.email ? 'Valid email' : ''}
                      required
                      placeholder="your.email@example.com"
                      helperText="We'll send updates to this email"
                    />

                    <Input
                      type="tel"
                      label="Mobile Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touched.has('phone') ? errors.phone : ''}
                      success={touched.has('phone') && !errors.phone && formData.phone ? 'Valid number' : ''}
                      required
                      placeholder="10-digit mobile number"
                      maxLength={10}
                    />
                  </div>

                  <Input
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="House number, Street, Area"
                  />

                  <div className="grid md:grid-cols-3 gap-6">
                    <Input
                      label="City"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />

                    <Input
                      label="State"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />

                    <Input
                      label="Pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      error={touched.has('pincode') ? errors.pincode : ''}
                      required
                      placeholder="6-digit pincode"
                      maxLength={6}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Document Upload */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload Documents</h2>
                    <p className="text-sm text-gray-600">
                      All documents must be clear, colored scans. Maximum file size: 2MB per document.
                    </p>
                  </div>

                  <Alert type="info">
                    <strong>Accepted formats:</strong> JPG, PNG, or PDF files only
                  </Alert>

                  {[
                    { field: 'proofOfIdentity', label: 'Proof of Identity', hint: 'Aadhaar, PAN Card, or Driving License' },
                    { field: 'proofOfAddress', label: 'Proof of Address', hint: 'Aadhaar, Utility Bill, or Rent Agreement' },
                    { field: 'proofOfBirth', label: 'Proof of Birth', hint: 'Birth Certificate or School Leaving Certificate' },
                    { field: 'photo', label: 'Recent Photograph', hint: 'Passport-size photo with white background' }
                  ].map(({ field, label, hint }) => (
                    <div key={field} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <label className="block font-medium text-gray-900">
                            {label} <span className="text-red-500">*</span>
                          </label>
                          <p className="text-sm text-gray-600 mt-1">{hint}</p>
                        </div>
                        <Tooltip content={`Upload your ${label.toLowerCase()}. File must be less than 2MB.`}>
                          <span />
                        </Tooltip>
                      </div>

                      {formData[field as keyof FormData] ? (
                        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg p-3">
                          <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                          <span className="text-sm text-green-900 flex-1">
                            {(formData[field as keyof FormData] as File).name}
                          </span>
                          <button
                            onClick={() => setFormData(prev => ({ ...prev, [field]: null }))}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                          <Upload className="h-5 w-5 text-gray-400" />
                          <span className="text-sm text-gray-600">Click to upload or drag and drop</span>
                          <input
                            type="file"
                            className="hidden"
                            accept="image/jpeg,image/jpg,image/png,application/pdf"
                            onChange={(e) => handleFileChange(e, field as keyof FormData)}
                          />
                        </label>
                      )}

                      {errors[field] && (
                        <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors[field]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Step 4: Review */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Review Your Application</h2>

                  <Alert type="warning">
                    Please review all information carefully. You cannot edit after submission.
                  </Alert>

                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Personal Details</h3>
                      <dl className="grid grid-cols-2 gap-3 text-sm">
                        <div><dt className="text-gray-600">Name:</dt><dd className="font-medium">{formData.firstName} {formData.middleName} {formData.lastName}</dd></div>
                        <div><dt className="text-gray-600">Date of Birth:</dt><dd className="font-medium">{formData.dateOfBirth}</dd></div>
                        <div><dt className="text-gray-600">Gender:</dt><dd className="font-medium capitalize">{formData.gender}</dd></div>
                        <div><dt className="text-gray-600">Place of Birth:</dt><dd className="font-medium">{formData.placeOfBirth}</dd></div>
                      </dl>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                      <dl className="space-y-2 text-sm">
                        <div><dt className="text-gray-600">Email:</dt><dd className="font-medium">{formData.email}</dd></div>
                        <div><dt className="text-gray-600">Phone:</dt><dd className="font-medium">{formData.phone}</dd></div>
                        <div><dt className="text-gray-600">Address:</dt><dd className="font-medium">{formData.address}, {formData.city}, {formData.state} - {formData.pincode}</dd></div>
                      </dl>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Documents Uploaded</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Proof of Identity</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Proof of Address</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Proof of Birth</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Photograph</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <input type="checkbox" id="terms" className="mt-1" required />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I declare that the information provided is correct to the best of my knowledge and I accept the 
                      <a href="/terms" className="text-blue-600 hover:underline ml-1">terms and conditions</a>.
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons - Level 2 Fix: Clear feedback */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {currentStep < 4 ? (
                  <Button onClick={handleNext}>
                    Next Step
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} loading={isSubmitting}>
                    Submit Application
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Help Section */}
          <Card className="mt-6">
            <CardContent className="p-6 bg-blue-50">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Need Help?</h3>
                  <p className="text-sm text-gray-600">
                    Call our helpline at <strong>1800-258-1800</strong> or 
                    <a href="/help" className="text-blue-600 hover:underline ml-1">visit our help center</a>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
