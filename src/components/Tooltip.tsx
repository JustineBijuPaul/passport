import { Info } from 'lucide-react';
import { useState } from 'react';

interface TooltipProps {
  term: string;
  definition: string;
  children: React.ReactNode;
}

export default function Tooltip({ term, definition, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
        className="cursor-help"
      >
        <span className="inline-flex items-center gap-1 border-b border-dashed border-[#005b9c] text-[#005b9c]">
          {children}
          <Info className="w-3.5 h-3.5" />
        </span>
      </div>
      
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-64 animate-fade-in">
          <div className="bg-[#0c1364] text-white rounded-lg p-3 shadow-xl">
            <div className="font-semibold mb-1 text-[#f5dc98]">{term}</div>
            <div className="text-sm leading-relaxed">{definition}</div>
          </div>
          <div className="w-3 h-3 bg-[#0c1364] rotate-45 absolute top-full left-1/2 -translate-x-1/2 -mt-1.5"></div>
        </div>
      )}
    </div>
  );
}
