import { Info, X } from 'lucide-react';
import { useState, createContext, useContext } from 'react';
import type { ReactNode } from 'react';

// Centralized terminology database
export const PASSPORT_TERMS: Record<string, { full: string; definition: string; tip?: string }> = {
  'PSK': {
    full: 'Passport Seva Kendra',
    definition: 'Government center where you visit for document verification and biometric capture (photo + fingerprints).',
    tip: 'Find your nearest PSK when booking an appointment'
  },
  'POPSK': {
    full: 'Post Office Passport Seva Kendra',
    definition: 'Passport services available at select post offices. Same process as PSK, often less crowded.',
    tip: 'Check if there\'s a POPSK near you for shorter wait times'
  },
  'Tatkaal': {
    full: 'Urgent/Express Service',
    definition: 'Expedited passport processing in 1-3 working days instead of 15-30 days. Costs ₹2,000 extra.',
    tip: 'Choose Tatkaal only if you have urgent travel within 2 weeks'
  },
  'ARN': {
    full: 'Application Reference Number',
    definition: 'Your unique 15-digit tracking number (e.g., AR1234567890123). Issued after payment.',
    tip: 'Save this number! You need it to track status and book appointments'
  },
  'ECR': {
    full: 'Emigration Check Required',
    definition: 'Passport category for those without 10th grade education. Requires emigration clearance for certain countries.',
    tip: 'If you have 10th grade certificate, you qualify for Non-ECR'
  },
  'Non-ECR': {
    full: 'Non-Emigration Check Required',
    definition: 'Passport category for those with 10th grade or higher education. No emigration clearance needed.',
    tip: 'Most applicants qualify for Non-ECR with standard education documents'
  },
  'ECNR': {
    full: 'Emigration Check Not Required',
    definition: 'Same as Non-ECR. Category for educated applicants who don\'t need emigration clearance.',
    tip: 'Submit your 10th grade certificate to get ECNR status'
  },
  'Police Verification': {
    full: 'Police Verification',
    definition: 'Background check by local police at your address. Officer may visit your home.',
    tip: 'Ensure someone is home during 9 AM - 6 PM on weekdays after applying'
  },
  'Biometric': {
    full: 'Biometric Data',
    definition: 'Your fingerprints and digital photograph captured at PSK. Used for identity verification.',
    tip: 'Arrive with clean, dry hands. Avoid hand cream on appointment day'
  },
  'Re-issue': {
    full: 'Passport Re-issue',
    definition: 'Renewal of existing passport due to expiry, damage, or need for additional pages.',
    tip: 'Apply for re-issue if your passport expires within 1 year'
  },
  'Fresh Passport': {
    full: 'New Passport Application',
    definition: 'First-time passport application for someone who has never held an Indian passport.',
    tip: 'Prepare all original documents plus one self-attested photocopy each'
  },
  'Annexure': {
    full: 'Supporting Declaration Forms',
    definition: 'Standard affidavit formats required for specific situations (name change, lost passport, etc.).',
    tip: 'Download annexures from the official portal before your appointment'
  }
};

// Context for showing term explanations globally
interface TermContextType {
  activeTerm: string | null;
  showTerm: (term: string) => void;
  hideTerm: () => void;
}

const TermContext = createContext<TermContextType>({
  activeTerm: null,
  showTerm: () => {},
  hideTerm: () => {}
});

export function TermProvider({ children }: { children: ReactNode }) {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  return (
    <TermContext.Provider value={{
      activeTerm,
      showTerm: setActiveTerm,
      hideTerm: () => setActiveTerm(null)
    }}>
      {children}
      
      {/* Global term explanation overlay */}
      {activeTerm && PASSPORT_TERMS[activeTerm] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30" onClick={() => setActiveTerm(null)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[#005b9c]/10 flex items-center justify-center">
                  <Info className="w-5 h-5 text-[#005b9c]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0c1364] text-lg">{activeTerm}</h3>
                  <p className="text-sm text-[#666]">{PASSPORT_TERMS[activeTerm].full}</p>
                </div>
              </div>
              <button onClick={() => setActiveTerm(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-[#191919] mb-4">{PASSPORT_TERMS[activeTerm].definition}</p>
            
            {PASSPORT_TERMS[activeTerm].tip && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-sm text-amber-800">
                  <strong>💡 Tip:</strong> {PASSPORT_TERMS[activeTerm].tip}
                </p>
              </div>
            )}
            
            <button 
              onClick={() => setActiveTerm(null)}
              className="mt-4 w-full py-2 bg-[#005b9c] text-white rounded-lg hover:bg-[#004a8c] transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </TermContext.Provider>
  );
}

export function useTerm() {
  return useContext(TermContext);
}

// Inline term component - shows explanation on click/hover
interface TermProps {
  term: keyof typeof PASSPORT_TERMS;
  children?: ReactNode;
}

export function Term({ term, children }: TermProps) {
  const { showTerm } = useTerm();
  const [showTooltip, setShowTooltip] = useState(false);
  
  const termData = PASSPORT_TERMS[term];
  if (!termData) return <span>{children || term}</span>;

  return (
    <span 
      className="relative inline-flex items-center gap-0.5 cursor-help group"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={() => showTerm(term)}
    >
      <span className="border-b border-dashed border-[#005b9c] text-[#005b9c] hover:text-[#003d7a] transition-colors">
        {children || term}
      </span>
      <Info className="w-3 h-3 text-[#005b9c] opacity-60" />
      
      {/* Hover tooltip - quick explanation */}
      {showTooltip && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-[#0c1364] text-white text-xs rounded-lg shadow-xl z-50 animate-fade-in pointer-events-none">
          <span className="block font-semibold text-[#f5dc98] mb-1">{termData.full}</span>
          <span className="block leading-relaxed">{termData.definition}</span>
          <span className="block mt-2 text-white/60 text-[10px]">Click for more details</span>
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-[#0c1364] rotate-45"></span>
        </span>
      )}
    </span>
  );
}

export default Term;
