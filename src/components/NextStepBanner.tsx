import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NextStep {
  step: number;
  action: string;
  message: string;
}

interface NextStepBannerProps {
  onActionClick?: () => void;
}

export default function NextStepBanner({ onActionClick }: NextStepBannerProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [nextStep, setNextStep] = useState<NextStep | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const stored = localStorage.getItem('passportNextStep');
      if (stored) {
        setNextStep(JSON.parse(stored));
        setIsDismissed(false);
      }
    } else {
      setNextStep(null);
      localStorage.removeItem('passportNextStep');
    }
  }, [isAuthenticated]);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.removeItem('passportNextStep');
  };

  const handleActionClick = () => {
    // Navigate based on current step
    if (nextStep) {
      if (nextStep.step === 2) {
        navigate('/apply');
      } else if (nextStep.step === 3) {
        // Payment step - would go to payment page
        navigate('/apply');
      } else if (nextStep.step === 4) {
        navigate('/appointments');
      }
    }
    handleDismiss();
    onActionClick?.();
  };

  if (!nextStep || isDismissed || !isAuthenticated) return null;

  return (
    <div className="bg-linear-to-r from-green-600 to-green-700 text-white py-3 px-4 relative">
      <div className="container flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Step 1 Complete</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            <span className="font-semibold">Next: {nextStep.action}</span>
          </div>
          <span className="text-sm text-white/80 hidden lg:inline">— {nextStep.message}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={handleActionClick}
            className="bg-white text-green-700 px-4 py-1.5 rounded font-medium text-sm hover:bg-green-50 transition-colors flex items-center gap-2"
          >
            Continue Application
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={handleDismiss}
            className="text-white/70 hover:text-white p-1"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
