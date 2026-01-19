import { type ReactNode, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TooltipProps {
  content: string | ReactNode;
  children?: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
}

export default function Tooltip({ content, children, side = 'top' }: TooltipProps) {
  const [show, setShow] = useState(false);

  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <div className="relative inline-flex items-center">
      <div
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
        className="cursor-help"
      >
        {children || <HelpCircle className="h-4 w-4 text-gray-400 hover:text-gray-600" />}
      </div>
      
      {show && (
        <div
          className={cn(
            'absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg',
            'max-w-xs whitespace-normal',
            positions[side]
          )}
        >
          {content}
          <div
            className={cn(
              'absolute w-2 h-2 bg-gray-900 rotate-45',
              side === 'top' && 'bottom-1 left-1/2 -translate-x-1/2',
              side === 'bottom' && 'top-1 left-1/2 -translate-x-1/2',
              side === 'left' && 'right-1 top-1/2 -translate-y-1/2',
              side === 'right' && 'left-1 top-1/2 -translate-y-1/2'
            )}
          />
        </div>
      )}
    </div>
  );
}
