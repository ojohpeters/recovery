import Link from "next/link";
import type { ReactNode } from "react";
import { primaryTelegram, primaryWhatsapp, site, whatsapp } from "@/lib/site";
import { Icon, TelegramIcon, WhatsAppIcon } from "./Icon";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

export function ChatButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a className="btn btn-wa max-sm:flex-1" href={primaryWhatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
      <a className="btn btn-tg max-sm:flex-1" href={primaryTelegram} target="_blank" rel="noopener noreferrer"><TelegramIcon />Telegram</a>
    </div>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="glow pointer-events-none absolute inset-0" />
      <div className="container-x relative py-12 md:py-16">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="h-page mt-5 max-w-3xl">{title}</h1>
        <p className="lead mt-6 max-w-2xl">{lead}</p>
      </div>
    </section>
  );
}

export function Section({ children, className = "", tone }: { children: ReactNode; className?: string; tone?: "alt" }) {
  return (
    <section className={`py-12 md:py-16 ${tone === "alt" ? "section-alt" : ""} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal className="mb-8 max-w-2xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h-section mt-4">{title}</h2>
      {lead && <p className="lead mt-5">{lead}</p>}
    </Reveal>
  );
}

export function FeatureCard({ icon, title, children, tags, delay = 0 }: { icon: string; title: string; children: ReactNode; tags?: string[]; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard className="h-full p-5">
        <div className="pop icon-tile mb-4">
          <Icon name={icon} className="h-[1.35rem] w-[1.35rem]" />
        </div>
        <h3 className="text-[1.05rem] font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
        {tags && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((t) => (<span key={t} className="rounded-md border border-line bg-raised px-2 py-0.5 font-mono text-[.68rem] text-muted">{t}</span>))}
          </div>
        )}
      </TiltCard>
    </Reveal>
  );
}

const firstAid: [string, string][] = [
  ["Stop using the drive.", "Don't save, download, install or copy anything onto it."],
  ["Don't format it again.", "And don't accept “Repair”, “Scan and fix” or “Initialize” if your computer offers."],
  ["Don't install recovery software on that drive.", "The installation itself can overwrite the files you want back."],
  ["Lost files on your main drive?", "Use the computer as little as possible until we've spoken."],
  ["Clicking or grinding noises?", "Power it off. That is a physical fault and needs a hands-on lab."],
];

export function FirstAid() {
  return (
    <Reveal>
      <div className="card grid gap-10 overflow-hidden border-warn/25 p-7 md:grid-cols-[.85fr_1.15fr] md:p-9" style={{ background: "linear-gradient(135deg, #fff7e6, #fff 60%)" }}>
        <div>
          <span className="eyebrow" style={{ color: "var(--color-warn)" }}>First aid for your data</span>
          <h2 className="h-section mt-4">Just lost something? Do this now.</h2>
          <p className="lead mt-5">Lost files stay recoverable only until something new is written over them. The next few minutes matter more than anything we do later.</p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line">
          {firstAid.map(([strong, rest], i) => (
            <li key={strong} className="flex gap-4 bg-[#fff] p-4">
              <span className="font-mono text-sm text-warn">0{i + 1}</span>
              <span className="text-sm leading-relaxed text-muted"><strong className="font-semibold text-ink">{strong}</strong> {rest}</span>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

export function Cta({ title = "Tell us what happened. We'll tell you what's possible.", text = "Send a short message describing your drive and what went wrong. You get an honest assessment before anything else happens.", message }: { title?: string; text?: string; message?: string }) {
  const wa = message ? whatsapp(site.lines[0].digits, message) : primaryWhatsapp;
  return (
    <section className="pb-14 pt-2 md:pb-20">
      <div className="container-x">
        <Reveal>
          <div className="cta-panel on-dark relative overflow-hidden rounded-2xl px-7 py-10 text-center md:px-16 md:py-14">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative">
              <h2 className="h-section mx-auto max-w-2xl">{title}</h2>
              <p className="lead mx-auto mt-5 max-w-xl">{text}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
                <a className="btn btn-tg" href={primaryTelegram} target="_blank" rel="noopener noreferrer"><TelegramIcon />Telegram</a>
                <Link className="btn btn-ghost" href="/contact">Describe your case<Icon name="arrow" /></Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
