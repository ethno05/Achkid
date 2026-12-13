import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDE4D3] text-[#7A0F1D] p-6 text-center zellige-subtle ${className}`}
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-80"
        >
          <path
            d="M28 18H36L35 22L48 40H16L29 22L28 18Z"
            stroke="#D4AF37"
            strokeWidth="2"
            fill="#7A0F1D"
          />
          <path
            d="M14 42H50C48 48 41 52 32 52C23 52 16 48 14 42Z"
            stroke="#D4AF37"
            strokeWidth="2"
            fill="#7A0F1D"
          />
        </svg>
        <span className="font-display text-base font-semibold text-[#7A0F1D]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
