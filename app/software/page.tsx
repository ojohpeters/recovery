import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero, Section, SectionHead } from "@/components/Blocks";
import { Icon, TelegramIcon, WhatsAppIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { primaryTelegram, site, SOFTWARE_HELLO, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Recovery software",
  description: "Professional data recovery software for $5 a day: R-Studio, Stellar Phoenix, Parted Magic, Paladin, EaseUS Partition Master and more.",
};

const wa = whatsapp(site.lines[0].digits, SOFTWARE_HELLO);

const tools: { icon: string; name: string; kind: string; text: string; tags: string[] }[] = [
  { icon: "hdd", name: "R-Studio", kind: "Data recovery", text: "Deep recovery from deleted, formatted and damaged file systems, with RAID reconstruction and disk imaging.", tags: ["Windows", "macOS", "Linux"] },
  { icon: "image", name: "Stellar Phoenix", kind: "Data recovery", text: "Straightforward recovery of deleted files, photos and video from drives, USB sticks and memory cards.", tags: ["Windows", "macOS"] },
  { icon: "boot", name: "Parted Magic", kind: "Bootable toolkit", text: "Boots from USB to partition, clone and rescue data when the installed system won't start.", tags: ["Boot USB"] },
  { icon: "shield", name: "Paladin", kind: "Bootable imaging", text: "A bootable environment for making a safe, write-protected copy of a drive before any recovery work.", tags: ["Boot USB"] },
  { icon: "partition", name: "EaseUS Partition Master", kind: "Partition management", text: "Resize, repair and manage partitions, and bring back partitions that were lost or deleted.", tags: ["Windows"] },
];

const steps: [string, string][] = [
  ["Tell us the problem", "What device, what happened, and which computer you'll use. A screenshot of the error helps."],
  ["We recommend the tool", "We tell you which software fits your case, and say so if software alone won't be enough."],
  ["You get access", "Pay for the days you need and we get you set up."],
];

const diy = ["Files deleted recently", "A quick-formatted USB stick or memory card", "You're comfortable following technical steps", "You have a second drive to recover onto"];
const remote = ["The data is important and you get one chance", "The drive shows as RAW or a partition is missing", "The computer won't boot", "You already tried a tool and it didn't work"];

export default function Software() {
  return (
    <>
      <PageHero eyebrow="Recovery software" title="Professional recovery software, by the day." lead="Want to run the recovery yourself? Get the same professional tools we work with, without buying a full licence you'll use once." />

      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:row-span-2">
            <div className="card navy-panel on-dark flex h-full flex-col justify-between gap-8 p-7">
              <div>
                <span className="eyebrow">Pricing</span>
                <div className="mt-5 flex items-end gap-2"><span className="text-6xl font-semibold tracking-tighter">$5</span><span className="pb-2 text-lg text-muted">per day</span></div>
                <p className="mt-4 leading-relaxed text-muted">Pay only for the days you need. Most simple recoveries are done in one.</p>
                <ul className="mt-6 grid gap-3 text-sm text-muted">
                  {["We help you pick the right tool first", "Guidance on installing it safely", "Switch to a remote session if you get stuck"].map((t) => (
                    <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-ink" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
                <a className="btn btn-tg" href={primaryTelegram} target="_blank" rel="noopener noreferrer"><TelegramIcon />Telegram</a>
              </div>
            </div>
          </Reveal>
          {tools.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.06} className="h-full">
              <TiltCard className="h-full p-5">
                <div className="flex items-center gap-3">
                  <div className="pop icon-tile"><Icon name={t.icon} className="h-5 w-5" /></div>
                  <div>
                    <h2 className="text-[1.05rem] font-semibold tracking-tight">{t.name}</h2>
                    <div className="font-mono text-[.68rem] uppercase tracking-wider text-dim">{t.kind}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{t.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.tags.map((tag) => (<span key={tag} className="rounded-md border border-line bg-raised px-2 py-0.5 font-mono text-[.68rem] text-muted">{tag}</span>))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
          <Reveal className="h-full lg:col-span-2 lg:col-start-2">
            <div className="card flex h-full flex-wrap items-center justify-between gap-4 border-dashed p-5">
              <div>
                <h2 className="text-[1.05rem] font-semibold tracking-tight">Looking for a different tool?</h2>
                <p className="mt-1 text-sm text-muted">This list isn&apos;t everything we have. Ask us and we&apos;ll tell you if we can help.</p>
              </div>
              <a className="btn btn-ghost btn-sm" href={wa} target="_blank" rel="noopener noreferrer">Ask us<Icon name="arrow" /></a>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="How it works" title="Three steps, and you only pay for what will work." />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title}><Reveal delay={i * 0.07} className="h-full">
              <div className="card h-full p-5">
                <div className="flex items-center gap-3"><span className="font-mono text-sm text-cyan">0{i + 1}</span><span className="h-px flex-1 bg-line" /></div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal></li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead eyebrow="Software or service?" title="Not sure whether to do it yourself?" lead="Both are fine choices. It depends on the problem and how much the data matters." />
        <div className="grid gap-4 md:grid-cols-2">
          {[{ title: "Software is a good fit when", items: diy, href: null }, { title: "Book a remote session when", items: remote, href: "/how-it-works" }].map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <div className="card h-full p-6">
                <h3 className="text-lg font-semibold tracking-tight">{col.title}</h3>
                <ul className="mt-4 divide-y divide-line">
                  {col.items.map((t) => (<li key={t} className="flex gap-3 py-2.5 text-sm text-muted"><Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-cyan" />{t}</li>))}
                </ul>
                {col.href && <Link href={col.href} className="btn btn-ghost btn-sm mt-5">How a session works<Icon name="arrow" /></Link>}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-4">
          <div className="card flex gap-4 border-warn/30 p-5">
            <Icon name="alert" className="mt-0.5 h-5 w-5 flex-none text-warn" />
            <p className="text-sm leading-relaxed text-muted"><strong className="font-semibold text-ink">One rule before you install anything:</strong> never install recovery software on the drive you lost files from, and never save recovered files back onto it. Either can overwrite what you&apos;re trying to rescue.</p>
          </div>
        </Reveal>
        <p className="mt-6 text-xs leading-relaxed text-dim">Product names are trademarks of their respective owners and are used here only to identify the software.</p>
      </Section>
      <Cta title="Tell us what you need to recover." text="We'll recommend the software that fits, or tell you if a remote session is the safer route." message={SOFTWARE_HELLO} />
    </>
  );
}
