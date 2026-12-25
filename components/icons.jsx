const paths = {
 eye:<><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  calendar:<><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5"/></>,
  file:<><path d="M13 2H5v20h14V8zM13 2v6h6M9 13h6M9 17h4"/></>,
  lock:<><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/></>,

  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  message: <><path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-3.6A3 3 0 0 1 3 15V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v8Z" /><path d="M8 10h8M8 14h5" /></>,
  flask: <><path d="M9 3h6M10 3v6.4L4.7 19.1A1.4 1.4 0 0 0 6 21h12a1.4 1.4 0 0 0 1.3-1.9L14 9.4V3" /><path d="M8 15h8" /></>,
  blood: <><path d="M12 3S6.5 9.4 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.4 12 3 12 3Z" /><path d="M9.5 15.5c.5 1.1 1.4 1.7 2.5 1.8" /></>,
  scope: <><path d="M9 3h4v4H9zM11 7v5a4 4 0 1 1-4 4" /><path d="M8 18h10M17 21H6M13 12h4l3 5" /></>,
  microbe: <><path d="M8 8a5 5 0 0 1 8 6l2 2a2 2 0 1 1-3 3l-2-2a5 5 0 0 1-6-8Z" /><path d="m7 5 1 2m5-3-.5 2M4 12l2-.3m11-1.4 2-1M9 14l.01.01M13 10l.01.01" /></>,
  dna: <><path d="M8 3c8 3 0 15 8 18M16 3C8 6 16 18 8 21" /><path d="M9 6h6M9 12h6M9 18h6" /></>,
  heart: <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.9-8.5a5.5 5.5 0 0 0-.1-7.8Z" />,
  stethoscope: <><path d="M6 3v5a4 4 0 0 0 8 0V3M6 3H4m8 0h2" /><path d="M10 12v2a4 4 0 0 0 8 0v-1.5" /><circle cx="19" cy="11" r="2" /></>,
  activity: <path d="M3 12h4l2.2-6 4.2 12 2.2-6H21" />,
  home: <><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9Z" /><path d="M9 21v-6h6v6" /></>,
  shield: <path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" />,
  award: <><circle cx="12" cy="8" r="5" /><path d="m8.5 12.5-1 8 4.5-2.5 4.5 2.5-1-8" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1.5a4.5 4.5 0 0 1 4.5-4.5h3a4.5 4.5 0 0 1 4.5 4.5V20M16 5.5a3 3 0 0 1 0 5.8M19 20v-1.5a4.5 4.5 0 0 0-2.5-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m12 12 7-7" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  phone: <path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.7C3.8 14.3 9.7 20.2 19.3 21a1.5 1.5 0 0 0 1.7-1.5V17l-4-1.5-1.5 2.2A15.7 15.7 0 0 1 6.3 8.5L8.5 7 7 3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  star: <path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.7l6.2-.9L12 3Z" />,
  play: <><path d="m9 7 7 5-7 5V7Z" /><circle cx="12" cy="12" r="9" /></>,
  pause: <><path d="M10 9v6m4-6v6" /><circle cx="12" cy="12" r="9" /></>,
  tiktok: <path fill="currentColor" stroke="none" d="M14.3 3c.4 2.8 2 4.7 4.7 5.1v3.1c-1.7.1-3.3-.4-4.7-1.3v5.8a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.9 2.6V3h3.1Z" />,
};

export default function Icon({ name, size = 24, className = "", strokeWidth = 1.8 }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.heart}
    </svg>
  );
}
