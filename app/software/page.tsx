import type { Metadata } from "next";
import Link from "next/link";
import { Cta, FeatureCard, PageHero, Section, SectionHead } from "@/components/Blocks";
import { Icon, TelegramIcon, WhatsAppIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { primaryTelegram, site, SOFTWARE_HELLO, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Recovery software",
  description: "We sell data recovery software for any situation: deleted files, formatted drives, lost partitions, photo and video repair, cloning, Mac, RAID and NAS.",
};

const wa = whatsapp(site.lines[0].digits, SOFTWARE_HELLO);

const categories: [string, string, string, string[]][] = [
  ["trash", "Deleted file recovery", "Bring back files removed by mistake or emptied from the Recycle Bin or Trash.", ["Windows", "macOS", "Linux"]],
  ["partition", "Partition & format recovery", "Find lost partitions and recover data from formatted or RAW drives.", ["NTFS", "exFAT", "FAT32", "ext4"]],
  ["image", "Photo & video recovery", "Made for memory cards and cameras, including RAW photo and video formats.", ["SD", "microSD", "CF"]],
  ["wrench", "File repair", "Repair photos, videos and documents that were recovered but won't open.", ["Photos", "Video", "Documents"]],
  ["clone", "Drive cloning & imaging", "Make a full copy of a failing or important drive before working on it.", ["HDD", "SSD", "USB"]],
  ["laptop", "Mac recovery", "Tools built for Apple file systems and Mac hardware.", ["APFS", "HFS+"]],
  ["server", "RAID & NAS recovery", "Rebuild arrays and recover data from multi-disk storage.", ["RAID 0 / 1 / 5", "NAS"]],
  ["boot", "Bootable recovery media", "Start a computer that won't boot and reach the files inside.", ["USB boot"]],
];

const steps: [string, string][] = [
  ["Tell us the problem", "What device, what happened, and which computer you'll use. A screenshot of the error helps."],
  ["We recommend the tool", "We tell you which software fits your case, and say so honestly if software alone won't be enough."],
  ["You get your software", "Once you've decided, we send you the software and what you need to get started."],
];

const diy = ["Files deleted recently", "A quick-formatted USB stick or memory card", "You're comfortable following technical steps", "You have a second drive to recover onto"];
const remote = ["The data is important and you get one chance", "The drive shows as RAW or a partition is missing", "The computer won't boot", "You already tried a tool and it didn't work"];

export default function Software() {
  return (
    <>
      <PageHero eyebrow="Recovery software" title="Any recovery software you need, matched to your problem." lead="Prefer to do it yourself? We supply recovery software for every kind of logical data loss, and help you choose the right one before you spend anything." />
      <Section>
        <SectionHead eyebrow="What we supply" title="Software for every kind of data loss." lead="Don't see what you need? Ask. If it's recovery software, we can most likely get it for you." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(([icon, title, text, tags], i) => (<FeatureCard key={title} icon={icon} title={title} tags={tags} delay={(i % 4) * 0.05}>{text}</FeatureCard>))}
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-3">
          <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Ask for software on WhatsApp</a>
          <a className="btn btn-tg" href={primaryTelegram} target="_blank" rel="noopener noreferrer"><TelegramIcon />Telegram</a>
        </Reveal>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="How buying works" title="Three steps, and you only buy what will work." />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title}><Reveal delay={i * 0.07} className="h-full">
              <div className="card h-full p-6">
                <div className="flex items-center gap-3"><span className="gradient-text text-4xl font-semibold tracking-tighter">0{i + 1}</span><span className="h-px flex-1 bg-gradient-to-r from-violet/70 to-transparent" /></div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal></li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead eyebrow="Software or service?" title="Not sure whether to do it yourself?" lead="Both are fine choices. It depends on the problem and how much the data matters." />
        <div className="grid gap-4 md:grid-cols-2">
          {[{ title: "Software is a good fit when", items: diy, tone: "border-t-cyan", icon: "text-cyan", href: null }, { title: "Book a remote session when", items: remote, tone: "border-t-violet", icon: "text-violet", href: "/how-it-works" }].map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <div className={`card h-full border-t-2 p-7 ${col.tone}`}>
                <h3 className="text-lg font-semibold tracking-tight">{col.title}</h3>
                <ul className="mt-5 divide-y divide-line">
                  {col.items.map((t) => (<li key={t} className="flex gap-3 py-3 text-sm text-muted"><Icon name="check" className={`mt-0.5 h-4 w-4 flex-none ${col.icon}`} />{t}</li>))}
                </ul>
                {col.href && <Link href={col.href} className="btn btn-ghost btn-sm mt-6">How a session works<Icon name="arrow" /></Link>}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <div className="card flex gap-4 border-warn/40 p-5" style={{ background: "linear-gradient(135deg, rgba(251,191,36,.18), rgba(249,115,22,.05))" }}>
            <Icon name="alert" className="mt-0.5 h-5 w-5 flex-none text-warn" />
            <p className="text-sm leading-relaxed text-muted"><strong className="font-semibold text-white">One rule before you install anything:</strong> never install recovery software on the drive you lost files from, and never save recovered files back onto it. Either can overwrite what you&apos;re trying to rescue.</p>
          </div>
        </Reveal>
      </Section>
      <Cta title="Tell us what you need to recover." text="We'll recommend the software that fits, or tell you if a remote session is the safer route." message={SOFTWARE_HELLO} />
    </>
  );
}
