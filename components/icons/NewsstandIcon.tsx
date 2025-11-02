import React from 'react';

interface IconProps {
    active: boolean;
}

export const NewsstandIcon: React.FC<IconProps> = ({ active }) => (
  <svg
    className="w-6 h-6"
     fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
   <path 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    strokeWidth={2} 
    d="M3 10h18M3 14h18M10 3v18" 
    transform={active ? "skewX(-10)" : ""}
    />
    {active && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18" transform="skewX(-10)" />}
  </svg>
);
