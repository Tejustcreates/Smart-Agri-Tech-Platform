import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-10' }) => (
  <img
    src="/img/logo.png"
    alt="GrowSmart"
    className={`object-contain rounded-lg bg-white flex-shrink-0 ${className}`}
  />
);

export default Logo;
