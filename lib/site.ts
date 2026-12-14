export const site = {
  name: "Recovery Lab",
  tagline: "Remote data recovery",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  title: "Recovery Lab | Remote data recovery from your home",
  description:
    "Lost files after a format, accidental delete or drive error? We recover them remotely while you watch. Your laptop, HDD, SSD, USB or memory card never leaves home. Chat with us on WhatsApp or Telegram.",
  lines: [
    { label: "Line 1", display: "+52 1 627 121 4150", digits: "5216271214150" },
    { label: "Line 2", display: "+44 7723 134180", digits: "447723134180" },
  ],
  nav: [
    { href: "/services", label: "Services" },
    { href: "/software", label: "Software" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

const HELLO = "Hi Recovery Lab, I need help recovering my data.";

export const whatsapp = (digits: string, text: string = HELLO) =>
  `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
export const telegram = (digits: string) => `https://t.me/+${digits}`;

export const SOFTWARE_HELLO = "Hi Recovery Lab, I'm looking for recovery software.";

export const primaryWhatsapp = whatsapp(site.lines[0].digits);
export const primaryTelegram = telegram(site.lines[0].digits);
