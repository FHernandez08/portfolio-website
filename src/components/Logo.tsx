import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg 
      width="48" 
      height="48" 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle with gradient */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      
      {/* Outer glow circle */}
      <circle cx="24" cy="24" r="22" fill="url(#glowGradient)" />
      
      {/* Main background */}
      <circle cx="24" cy="24" r="20" fill="url(#logoGradient)" />
      
      {/* Inner dark circle for contrast */}
      <circle cx="24" cy="24" r="18" fill="#0f172a" opacity="0.9" />
      
      {/* Letter F */}
      <path 
        d="M 16 14 L 16 34 L 18.5 34 L 18.5 25 L 26 25 L 26 22.5 L 18.5 22.5 L 18.5 16.5 L 27 16.5 L 27 14 Z" 
        fill="url(#logoGradient)"
      />
      
      {/* Letter H */}
      <path 
        d="M 29.5 14 L 29.5 34 L 32 34 L 32 25 L 29.5 25 L 29.5 22.5 L 32 22.5 L 32 14 Z" 
        fill="url(#logoGradient)"
      />
      
      {/* Decorative dots */}
      <circle cx="14" cy="12" r="1.5" fill="#14b8a6" opacity="0.6" />
      <circle cx="34" cy="12" r="1.5" fill="#f97316" opacity="0.6" />
      <circle cx="24" cy="36" r="1.5" fill="#a855f7" opacity="0.6" />
    </svg>
  );
}
