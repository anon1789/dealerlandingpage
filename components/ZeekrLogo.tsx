import React from 'react';

export const ZeekrLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon: White Square with Black stylized path */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" fill="white"/>
        <path d="M14 6H20L20 18L26 24V34H20L20 22L14 16V6Z" fill="black" />
      </svg>
      
      {/* Wordmark - Updated to match Visual Synthesis typography (Bolder, Tighter) */}
      <svg width="110" height="24" viewBox="0 0 110 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <text x="0" y="20" fill="white" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="24" letterSpacing="-0.05em">ZEEKR</text>
      </svg>
    </div>
  );
};