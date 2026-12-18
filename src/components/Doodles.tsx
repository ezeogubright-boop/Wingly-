import React from 'react';

export const WinglyLogoMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-5' }) => (
  <svg
    viewBox="0 0 38 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2.5 5.2C1.8 3.2 3.3 1.2 5.4 1.2C6.9 1.2 8.2 2.1 8.7 3.5L12.6 14.8L16.5 4.8C17 3.5 18.2 2.6 19.6 2.6C21 2.6 22.2 3.5 22.7 4.8L26.6 14.8L30.5 3.5C31 2.1 32.3 1.2 33.8 1.2C35.9 1.2 37.4 3.2 36.7 5.2L30.6 22.5C30 24.2 28.4 25.3 26.6 25.3C24.9 25.3 23.3 24.3 22.6 22.7L19.6 15.3L16.6 22.7C15.9 24.3 14.3 25.3 12.6 25.3C10.8 25.3 9.2 24.2 8.6 22.5L2.5 5.2Z"
      fill="#DCFB63"
    />
  </svg>
);

export const DoodleWings: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 210 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Farther Wing (higher, slightly smaller behind) */}
    <g className="animate-wing-flutter" style={{ animationDelay: '0.25s' }}>
      <path
        d="M28 84C42 54 68 20 98 12C113 8 122 16 114 30C106 44 86 55 75 61C94 55 112 56 114 66C116 76 96 84 74 87C91 89 102 95 98 103C94 111 72 110 48 102L28 84Z"
        fill="#FFFFFF"
        stroke="#131817"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 82C62 66 84 46 98 34M49 90C67 82 86 75 99 72"
        stroke="#131817"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>

    {/* Foreground Wing (sweeping out from upper back) */}
    <g className="animate-wing-flutter">
      <path
        d="M22 108C45 84 92 48 134 38C152 34 162 43 152 57C141 72 114 84 99 90C125 84 148 86 151 98C154 110 128 118 100 120C123 123 137 131 132 141C127 151 98 148 68 138C81 146 84 153 76 157C66 161 42 143 22 118Z"
        fill="#FFFFFF"
        stroke="#131817"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 113C66 97 98 76 122 62M48 122C74 113 102 105 124 102M58 131C78 130 96 130 110 132"
        stroke="#131817"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export const DoodleCloud: React.FC<{ className?: string }> = ({ className = 'w-14 h-9' }) => (
  <svg
    viewBox="0 0 88 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M21 44H67C76.4 44 83 37.6 83 29.5C83 22.4 77.7 16.5 70.6 15.3C68.6 7.8 61.5 2.5 53 2.5C45.3 2.5 38.7 7 35.8 13.6C33.4 12.4 30.6 11.8 27.6 11.8C19.3 11.8 12.6 18 12.1 25.8C7.1 27.2 3.5 31.6 3.5 36.8C3.5 41.3 7.5 44 13.2 44H21Z"
      fill="#FFFFFF"
      stroke="#131817"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 38C29 39 36 39 42 38"
      stroke="#131817"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.28"
    />
  </svg>
);

export const DoodleBird: React.FC<{ className?: string }> = ({ className = 'w-14 h-12' }) => (
  <svg
    viewBox="0 0 74 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle curved corner accent line matching mockup */}
    <path
      d="M5 42C5 27 14 19 28 19"
      stroke="#131817"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Bird body */}
    <g className="animate-bird-bob">
      <path
        d="M35 16C31 16 28 19.2 28 23.2C28 25.2 28.8 27 30.1 28.3L27 36C25.5 39.8 28 44 32.1 44H42C48.6 44 54 38.6 54 32C54 27.6 51.6 23.8 48 21.8L43 19C41.2 17.1 38.3 16 35 16Z"
        fill="#FFFFFF"
        stroke="#131817"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tail */}
      <path
        d="M52 33L63 27L59 35L53 36"
        fill="#FFFFFF"
        stroke="#131817"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wing */}
      <path
        d="M37 31C41 29.5 46.5 31 47 35C47.4 38 43 40 38 38.5"
        stroke="#131817"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Beak */}
      <path
        d="M28 23L21.5 24.5L28 26.5"
        fill="#DCFB63"
        stroke="#131817"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eye */}
      <circle cx="33.5" cy="22.5" r="1.6" fill="#131817" />
      {/* Legs */}
      <path
        d="M37 44V51M43 44V51"
        stroke="#131817"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
