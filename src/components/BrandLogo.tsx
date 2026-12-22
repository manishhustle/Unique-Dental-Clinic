import { useState } from 'react';
import { clientConfig } from '../clientConfig';

interface BrandLogoProps {
  variant?: 'mark' | 'full';
  className?: string;
}

export function BrandLogo({ variant = 'mark', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0F766E] ${
          variant === 'mark' ? 'h-10 w-10' : 'h-20 w-20'
        } ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2">
          <path
            d="M12 5.2c-2-1.8-5.5-2-6.8 1.1-.8 2-.2 4.5.6 6.7.8 2.1 1.1 5.6 2.3 6.2 1.2.6 1.8-2.4 2.7-4 .3-.5 1.1-.5 1.4 0 .9 1.6 1.5 4.6 2.7 4 1.2-.6 1.5-4.1 2.3-6.2.8-2.2 1.4-4.7.6-6.7-1.3-3.1-4.8-2.9-6.8-1.1z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 8.2v3.6M10.2 10h3.6" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`overflow-hidden rounded-2xl bg-white p-2 ${className}`}>
        <img
          src={clientConfig.logoSrc}
          alt={`${clientConfig.clinicFullName} logo`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-white ${className}`}
    >
      <img
        src={clientConfig.logoSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="pointer-events-none absolute left-1/2 -top-[53%] w-[268%] max-w-none -translate-x-1/2 mix-blend-multiply"
      />
    </div>
  );
}
