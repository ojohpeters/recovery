import Link from "next/link";
import { site, telegram, whatsapp, primaryWhatsapp } from "@/lib/site";
import { Logo, WhatsAppIcon } from "./Icon";

export function Footer() {
  return (
    <>
      <footer className="mt-auto border-t border-line bg-surface">
        <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight"><Logo className="h-8 w-8" />{site.name}</Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">Remote recovery for formatted, corrupted and accidentally wiped drives. Your device never leaves your home.</p>
          </div>
          <div>
            <h2 className="font-mono text-[.7rem] uppercase tracking-[.16em] text-dim">Company</h2>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted">
              {site.nav.map((n) => (<li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>))}
              <li><Link href="/privacy" className="hover:text-white">Privacy &amp; security</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-[.7rem] uppercase tracking-[.16em] text-dim">Talk to us</h2>
            <ul className="mt-4 grid gap-4 text-sm text-muted">
              {site.lines.map((l) => (
                <li key={l.digits}>
                  <span className="font-mono text-white">{l.display}</span>
                  <div className="mt-1 flex gap-3">
                    <a href={whatsapp(l.digits)} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
                    <span className="text-line">/</span>
                    <a href={telegram(l.digits)} target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="container-x flex flex-wrap justify-between gap-2 py-5 text-xs text-dim">
            <span>© 2026 {site.name}. All rights reserved.</span>
            <span>Logical data recovery only. We do not repair physically damaged drives.</span>
          </div>
        </div>
      </footer>
      <a href={primaryWhatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25c366] text-[#03170c] shadow-[0_12px_30px_-8px_rgba(37,195,102,.7)] transition-transform hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
