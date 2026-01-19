import { type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function Alert({ type = 'info', title, children, className }: AlertProps) {
  const config = {
    info: {
      icon: Info,
      containerClass: 'bg-blue-50 border-blue-200 text-blue-900',
      iconClass: 'text-blue-600',
      titleClass: 'text-blue-900'
    },
    success: {
      icon: CheckCircle2,
      containerClass: 'bg-green-50 border-green-200 text-green-900',
      iconClass: 'text-green-600',
      titleClass: 'text-green-900'
    },
    warning: {
      icon: AlertCircle,
      containerClass: 'bg-yellow-50 border-yellow-200 text-yellow-900',
      iconClass: 'text-yellow-600',
      titleClass: 'text-yellow-900'
    },
    error: {
      icon: XCircle,
      containerClass: 'bg-red-50 border-red-200 text-red-900',
      iconClass: 'text-red-600',
      titleClass: 'text-red-900'
    }
  };

  const { icon: Icon, containerClass, iconClass, titleClass } = config[type];

  return (
    <div className={cn('rounded-lg border p-4', containerClass, className)}>
      <div className="flex gap-3">
        <Icon className={cn('h-5 w-5 shrink-0 mt-0.5', iconClass)} />
        <div className="flex-1">
          {title && <p className={cn('font-semibold mb-1', titleClass)}>{title}</p>}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
