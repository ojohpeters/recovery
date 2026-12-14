import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { TelegramIcon, WhatsAppIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { site, telegram, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a remote data recovery on WhatsApp or Telegram: +52 1 627 121 4150 or +44 7723 134180.",
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start with a message. That's all it takes." lead="We work over WhatsApp and Telegram. Reach us on either number, or use the short form to send your case details in one go." />
      <Section>
        <div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid gap-4">
            {site.lines.map((l, i) => (
              <Reveal key={l.digits} delay={i * 0.08}>
                <div className="card p-6">
                  <span className="eyebrow">{l.label}</span>
                  <div className="mt-3 font-mono text-xl tracking-tight">{l.display}</div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a className="btn btn-wa btn-sm" href={whatsapp(l.digits)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
                    <a className="btn btn-tg btn-sm" href={telegram(l.digits)} target="_blank" rel="noopener noreferrer"><TelegramIcon />Telegram</a>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.16}><p className="px-1 text-sm leading-relaxed text-muted">Tip: a photo or screenshot of the error message helps us assess your case much faster.</p></Reveal>
          </div>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </Section>
    </>
  );
}
