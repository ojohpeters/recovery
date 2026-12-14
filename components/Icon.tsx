import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />,
  format: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 15h.01M11 15h6M3 11h18" /></>),
  partition: (<><circle cx="12" cy="12" r="9" /><path d="M12 3v9l6.5 6" /></>),
  alert: (<><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v5M12 17.5v.01" /></>),
  boot: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M10 8l4 4M14 8l-4 4" /></>),
  eject: <path d="M12 5 5 14h14l-7-9ZM5 18h14" />,
  laptop: (<><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 19h20" /></>),
  hdd: (<><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="4" /><path d="M8 18h.01M12 10l2.5 4" /></>),
  ssd: (<><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h4v4H7zM15 10h2M15 14h2" /></>),
  usb: (<><rect x="8" y="9" width="8" height="12" rx="1.5" /><path d="M10 9V3h4v6" /></>),
  sd: (<><path d="M7 3h8l3 3v15H7V3Z" /><path d="M10 6v3M13 6v3" /></>),
  eye: (<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>),
  home: <path d="m3 11 9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />,
  shield: (<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.500-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>),
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.500l9 5 9-5" />,
  tag: (<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><path d="M7.500 8.500h.01" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.500 4.500 4.500L19 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  image: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.5" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>),
  clone: (<><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>),
  wrench: <path d="M14.5 6a4 4 0 0 0 5 5L11 19.500a2.100 2.100 0 0 1-3-3L16.500 8M14.500 6l2-2" />,
  server: (<><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.500h.01M7 16.500h.01" /></>),
  box: <path d="m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9" />,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 1.800a8.200 8.200 0 1 1-4.200 15.300l-.3-.2-2.900.8.8-2.900-.2-.3A8.200 8.200 0 0 1 12 3.800Zm-3.500 3.900c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.300s1 2.700 1.100 2.900c.2.2 2 3.100 4.900 4.200 2.400.9 2.900.8 3.400.7.5 0 1.700-.7 1.900-1.300.2-.7.2-1.200.2-1.300-.1-.2-.3-.2-.6-.4l-1.900-.9c-.3-.1-.5-.1-.7.1l-.9 1.100c-.1.2-.3.2-.6.1-.3-.2-1.200-.5-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.1-.3 0-.4.1-.6l.4-.5.3-.5v-.5L9.600 8.200c-.2-.5-.4-.5-.6-.5h-.5Z" />
    </svg>
  );
}

export function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.4 3.3 2.9 10.500c-1.200.5-1.200 1.200-.2 1.500l4.700 1.500 1.800 5.600c.2.6.4.8.8.8s.6-.2.9-.4l2.300-2.200 4.700 3.500c.9.5 1.500.2 1.700-.8l3.100-14.700c.3-1.300-.5-1.900-1.300-1.500ZM8.200 13.200l9.300-5.900c.4-.3.8-.1.5.2l-7.700 7-.3 3.200-1.800-4.500Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" fill="#0b1220" stroke="#1c2434" />
      <path d="M16 6.500 24.200 11.250v9.500L16 25.500l-8.200-4.750v-9.500Z" fill="none" stroke="#4f8cff" strokeWidth="1.800" strokeLinejoin="round" />
      <path d="M7.800 11.250 16 16l8.200-4.750M16 16v9.500" fill="none" stroke="#22d3ee" strokeWidth="1.800" strokeLinejoin="round" />
    </svg>
  );
}
