import React from 'react';

interface RIIBrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'color';
  showSubtitle?: boolean;
  className?: string;
}

export const RIIBrandLogo: React.FC<RIIBrandLogoProps> = ({
  size = 'md',
  variant = 'color',
  showSubtitle = true,
  className = ''
}) => {
  // Dimensions scaling
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const titleSizes = {
    sm: 'text-sm',
    md: 'text-base sm:text-lg',
    lg: 'text-xl sm:text-2xl',
    xl: 'text-2xl sm:text-3xl'
  };

  const subSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px] sm:text-[11px]',
    lg: 'text-xs',
    xl: 'text-sm'
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* SVG Emblem Torch Flame */}
      <div className={`relative flex-shrink-0 ${iconSizes[size]} flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 dark:from-slate-900 dark:to-indigo-950 p-1 border border-amber-500/30 shadow-md`}>
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Flame Petal 1 (Right Outer) */}
          <path
            d="M50 10 C62 25 72 40 68 52 C65 60 56 62 50 62 C58 55 60 42 50 10 Z"
            fill="#F97316"
          />
          {/* Flame Petal 2 (Left Outer) */}
          <path
            d="M50 10 C38 25 28 40 32 52 C35 60 44 62 50 62 C42 55 40 42 50 10 Z"
            fill="#EA580C"
          />
          {/* Flame Petal 3 (Center High Flame) */}
          <path
            d="M50 2 C58 20 62 38 50 56 C38 38 42 20 50 2 Z"
            fill="#FB923C"
          />
          {/* Torch Cone Top Bar */}
          <rect x="22" y="62" width="56" h="8" rx="3" fill="#15803D" />
          {/* Torch Handle Body */}
          <path
            d="M26 70 L34 112 C35 116 38 118 42 118 L58 118 C62 118 65 116 66 112 L74 70 Z"
            fill="#166534"
          />
        </svg>
      </div>

      {/* Brand Text Block */}
      <div className="flex flex-col leading-tight">
        <div className={`font-black tracking-tight ${titleSizes[size]} ${
          variant === 'light' ? 'text-white' : variant === 'dark' ? 'text-slate-900' : 'text-slate-900 dark:text-white'
        }`}>
          <span className="text-orange-600 dark:text-orange-400">VADODARA</span>{' '}
          <span className="text-emerald-700 dark:text-emerald-400">BUSINESS BAZIGAR</span>
        </div>

        {showSubtitle && (
          <div className={`font-bold tracking-wider uppercase flex items-center gap-1.5 ${subSizes[size]} ${
            variant === 'light' ? 'text-indigo-200' : 'text-emerald-800 dark:text-emerald-300'
          }`}>
            <span className="text-orange-500 font-extrabold">Vadodara District Level</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium tracking-normal text-[10px]">Entrepreneurship & Field Competition 2026</span>
          </div>
        )}
      </div>
    </div>
  );
};
