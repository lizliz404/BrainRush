import React from 'react';

export type IconName =
  | 'play'
  | 'timer'
  | 'calendar'
  | 'flame'
  | 'trophy'
  | 'book'
  | 'sliders'
  | 'pause'
  | 'soundOn'
  | 'soundOff'
  | 'heart'
  | 'heartEmpty'
  | 'exit'
  | 'home'
  | 'close'
  | 'copy'
  | 'check'
  | 'help'
  | 'chat'
  | 'retry'
  | 'download'
  | 'bolt'
  | 'lock'
  | 'sparkle'
  | 'swords'
  | 'palette';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 18, className = '' }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'play':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M6.5 4.75a1.25 1.25 0 0 1 1.9-1.07l11.2 7.25a1.25 1.25 0 0 1 0 2.14l-11.2 7.25a1.25 1.25 0 0 1-1.9-1.07V4.75Z" />
        </svg>
      );
    case 'timer':
      return (
        <svg {...common}>
          <circle cx="12" cy="13.5" r="7.5" />
          <path d="M12 13.5 15.2 10.3" />
          <path d="M9.5 3h5" />
          <path d="M12 3v3" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
          <path d="M8 3v4M16 3v4M3.5 10h17" />
          <path d="M9 14.5h2v2H9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'flame':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12.9 2.3c.4 2.7-1 4.8-2.6 6.4-1.4 1.4-2.3 2.7-2.3 4.5 0 2.4 1.8 4.3 4.1 4.3 2.5 0 4.4-2 4.4-4.7 0-1.6-.6-3.1-1.6-4.3 2.7 1.1 4.6 3.9 4.6 7.1 0 4.2-3.3 7.4-7.5 7.4s-7.5-3.2-7.5-7.4c0-3.3 1.7-5.9 4.1-8.3 1.6-1.6 3.1-3.1 4.3-5Z" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...common}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
          <path d="M7 6H4.5a1.5 1.5 0 0 0-1.5 1.5v1A3.5 3.5 0 0 0 6.5 12H7" />
          <path d="M17 6h2.5A1.5 1.5 0 0 1 21 7.5v1a3.5 3.5 0 0 1-3.5 3.5H17" />
          <path d="M12 14v5M8.5 20h7" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22V4.5Z" />
          <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19" />
          <path d="M9.5 7.5h5.5M9.5 11.5h4" />
        </svg>
      );
    case 'sliders':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 17h16" />
          <circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="15" cy="17" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <rect x="6" y="4.5" width="4.2" height="15" rx="1.4" />
          <rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" />
        </svg>
      );
    case 'soundOn':
      return (
        <svg {...common}>
          <path d="M11 5.5 6.5 9.2H3.8a.8.8 0 0 0-.8.8v4a.8.8 0 0 0 .8.8h2.7L11 18.5V5.5Z" fill="currentColor" stroke="none" />
          <path d="M15.2 9.2a4.3 4.3 0 0 1 0 5.6" />
          <path d="M18 6.8a7.8 7.8 0 0 1 0 10.4" />
        </svg>
      );
    case 'soundOff':
      return (
        <svg {...common}>
          <path d="M11 5.5 6.5 9.2H3.8a.8.8 0 0 0-.8.8v4a.8.8 0 0 0 .8.8h2.7L11 18.5V5.5Z" fill="currentColor" stroke="none" />
          <path d="m15.5 9.5 5 5M20.5 9.5l-5 5" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 20.6 4.7 13.7A4.9 4.9 0 0 1 11.7 6.8L12 7.2l.3-.4a4.9 4.9 0 0 1 7 6.9L12 20.6Z" />
        </svg>
      );
    case 'heartEmpty':
      return (
        <svg {...common}>
          <path d="M12 19.8 5.2 13.3a4.4 4.4 0 0 1 6.3-6.2l.5.5.5-.5a4.4 4.4 0 0 1 6.3 6.2L12 19.8Z" />
        </svg>
      );
    case 'exit':
      return (
        <svg {...common}>
          <path d="M15 18l-6-6 6-6" />
        </svg>
      );
    case 'home':
      return (
        <svg {...common}>
          <path d="M4.5 10.5 12 4.5l7.5 6" />
          <path d="M6.5 9.5V19h11V9.5" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="11" height="11" rx="2.2" />
          <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case 'help':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.6 9.5a2.5 2.5 0 0 1 4.7.9c0 1.6-2.3 2-2.3 3.4" />
          <circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...common}>
          <path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.8L5 20.5v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case 'retry':
      return (
        <svg {...common}>
          <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 8.8" />
          <path d="M4.5 4.5v4.3h4.3" />
        </svg>
      );
    case 'download':
      return (
        <svg {...common}>
          <path d="M12 4v11M8 11.5l4 4 4-4M4.5 19.5h15" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M13.3 2.5 4.8 13.4h6.1l-1 8.1 9.3-11.2h-6.2l.3-7.8Z" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="9" rx="2.2" />
          <path d="M8.5 11V7.8a3.5 3.5 0 0 1 7 0V11" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z" />
        </svg>
      );
    case 'swords':
      return (
        <svg {...common}>
          <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
          <path d="M13 19l6-6M16 16l4 4M19 21l2-2" />
          <path d="M9.5 17.5 21 6V3h-3L6.5 14.5" />
          <path d="M11 19l-6-6M8 16l-4 4M5 21l-2-2" />
        </svg>
      );
    case 'palette':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12.5" cy="8.2" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="10.5" r="1.2" fill="currentColor" stroke="none" />
          <path d="M14 15.5a2 2 0 0 1 2 2" />
        </svg>
      );
  }
};
