import React from 'react';

interface AchkidLogoProps {
  variant?: 'compact' | 'emblem';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Vector emblem faithfully inspired by the Achkid (أشكيد) brand identity:
 * Moroccan polylobed arch with geometric filigree, steaming tagine,
 * Arabic calligraphy "أشكيد", golden spoon flourish, and 8-point Moroccan star.
 */
export const AchkidLogo: React.FC<AchkidLogoProps> = ({
  variant = 'compact',
  tone = 'dark',
  className = '',
}) => {
  const redColor = tone === 'light' ? '#F7F2E9' : '#7A0F1D';
  const goldColor = '#D4AF37';
  const tagineBody = tone === 'light' ? '#F7F2E9' : '#7A0F1D';

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-3 select-none ${className}`}>
        <svg
          width="36"
          height="38"
          viewBox="0 0 64 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Moroccan polylobed arch */}
          <path
            d="M10 52V32C10 24 15 19 20 17C22 11 27 8 32 6C37 8 42 11 44 17C49 19 54 24 54 32V52"
            stroke={goldColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 50V33C15 27 19 23 23 21C25 16 28 13 32 11C36 13 39 16 41 21C45 23 49 27 49 33V50"
            stroke={goldColor}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {/* Rising steam */}
          <path
            d="M27 15C26 11 28 8 27 4M32 14C31 9 34 6 32 2M37 15C36 11 38 8 37 4"
            stroke={goldColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Tagine lid */}
          <path
            d="M29 19H35L34 22L45 36H19L30 22L29 19Z"
            fill={tagineBody}
            stroke={goldColor}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Geometric ornament on lid */}
          <path
            d="M32 25L35 30L32 34L29 30L32 25Z"
            stroke={goldColor}
            strokeWidth="1"
            fill="none"
          />
          {/* Tagine base dish */}
          <path
            d="M17 38H47C45 43 40 46 32 46C24 46 19 43 17 38Z"
            fill={tagineBody}
            stroke={goldColor}
            strokeWidth="1.2"
          />
          {/* Base line & 8-point star */}
          <line x1="12" y1="53" x2="26" y2="53" stroke={goldColor} strokeWidth="1.4" />
          <line x1="38" y1="53" x2="52" y2="53" stroke={goldColor} strokeWidth="1.4" />
          <polygon
            points="32,49 33.5,51.5 36,53 33.5,54.5 32,57 30.5,54.5 28,53 30.5,51.5"
            fill={goldColor}
          />
        </svg>
        <span className="flex items-baseline gap-2 whitespace-nowrap">
          <span
            className="font-display text-xl font-semibold tracking-wide"
            style={{ color: redColor }}
          >
            Achkid
          </span>
          <span
            className="font-arabic text-lg leading-none"
            style={{ color: goldColor }}
            dir="rtl"
            lang="ar"
          >
            أشكيد
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <svg
        width="104"
        height="92"
        viewBox="0 0 120 106"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer Moroccan arch */}
        <path
          d="M18 94V56C18 42 27 33 36 29C40 19 49 14 60 10C71 14 80 19 84 29C93 33 102 42 102 56V94"
          stroke={goldColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Inner filigree arch */}
        <path
          d="M25 92V58C25 46 32 39 40 35C44 27 51 22 60 18C69 22 76 27 80 35C88 39 95 46 95 58V92"
          stroke={goldColor}
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
        {/* Rising steam */}
        <path
          d="M51 24C49 17 53 12 51 5M60 22C58 14 62 9 60 2M69 24C67 17 71 12 69 5"
          stroke={goldColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Tagine cone */}
        <path
          d="M55 31H65L63.5 36L83 62H37L56.5 36L55 31Z"
          fill={tagineBody}
          stroke={goldColor}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Rosette on tagine */}
        <path
          d="M60 41L66 49L60 57L54 49L60 41Z"
          stroke={goldColor}
          strokeWidth="1.2"
        />
        <circle cx="60" cy="49" r="2.2" fill={goldColor} />
        {/* Tagine dish */}
        <path
          d="M34 66H86C82 74 73 79 60 79C47 79 38 74 34 66Z"
          fill={tagineBody}
          stroke={goldColor}
          strokeWidth="1.6"
        />
        {/* Spoon flourish line */}
        <path
          d="M22 92C44 88 72 95 94 90"
          stroke={goldColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="97" cy="89.5" rx="5" ry="2.6" fill={goldColor} />
      </svg>

      <div
        className="font-arabic text-3xl leading-tight mt-1"
        style={{ color: redColor }}
        dir="rtl"
        lang="ar"
      >
        أشكيد
      </div>
      <div
        className="font-display text-2xl font-bold tracking-[0.18em] mt-0.5"
        style={{ color: redColor }}
      >
        ACHKID
      </div>
      <div className="flex items-center gap-3 mt-1.5">
        <span className="h-px w-8 bg-[#D4AF37]" />
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B69024] font-medium">
          Chaque table est une fête
        </span>
        <span className="h-px w-8 bg-[#D4AF37]" />
      </div>
    </div>
  );
};
