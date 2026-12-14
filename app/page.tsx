import Link from "next/link";
import { ChatButtons, Cta, FeatureCard, FirstAid, Section, SectionHead } from "@/components/Blocks";
import { HeroVisual } from "@/components/HeroVisual";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

const facts = [
  ["home", "100% remote", "Your device stays on your desk", "text-violet"],
  ["eye", "Fully visible", "You watch the session live", "text-cyan"],
  ["shield", "Read-only", "We never write to the affected drive", "text-ok"],
  ["tag", "Quote first", "You know the cost before we start", "text-pink"],
];

const errors = [
  "You need to format the disk in drive E: before you can use it.",
  "E:\\ is not accessible. The file or directory is corrupted and unreadable.",
  "The volume does not contain a recognized file system.",
  "File system: RAW   ·   Capacity: 0 bytes",
  "Disk 1   ·   465.76 GB   ·   Unallocated",
  "This folder is empty.",
];

const devices: [string, string, string][] = [
  ["laptop", "Laptops & desktop PCs", "Files lost from your main computer, including the drive your system runs on."],
  ["hdd", "Hard drives", "Internal or external HDDs that were formatted, corrupted or lost a partition."],
  ["ssd", "SSDs & NVMe", "Solid-state drives with file system damage, lost partitions or accidental formatting."],
  ["usb", "USB flash drives", "Pen drives that ask to be formatted, show as RAW or were wiped by mistake."],
  ["sd", "Memory cards", "SD and microSD cards from cameras, phones and drones, read through your computer."],
  ["eject", "External drives", "Portable drives unplugged mid-transfer or without ejecting, now unreadable."],
];

const software = ["Deleted file recovery", "Partition recovery", "Photo & video recovery", "File repair", "Drive cloning", "Mac recovery", "RAID & NAS", "Boot media"];

const steps: [string, string][] = [
  ["Message us", "Tell us on WhatsApp or Telegram what the device is and what happened."],
  ["Assessment", "We ask a few questions and tell you honestly whether remote recovery fits your case."],
  ["Remote session", "You let us connect. We scan and rebuild while you watch on your own screen."],
  ["Files back", "Recovered files are saved to a separate drive of yours, and you verify them."],
];

const layers = [
  { dot: "bg-cyan", title: "Your files", badge: "We recover", ok: true, text: "Photos, documents, videos, projects. Deleted or hidden, but often still on the disk." },
  { dot: "bg-violet", title: "File system & partitions", badge: "We rebuild", ok: true, text: "The index that tells your computer where files live. Formatting and corruption damage this layer." },
  { dot: "bg-bad", title: "The physical device", badge: "Not remote", ok: false, text: "Clicking, dropped, burnt, water damaged or not detected at all. That needs a hands-on lab, and we tell you so straight away." },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="glow pointer-events-none absolute inset-0" />
        <div className="container-x relative grid items-center gap-10 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:pb-24">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#4a54b0] bg-violet/15 px-3.5 py-1.5 text-xs text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-ok shadow-[0_0_0_4px_rgba(52,211,153,.18)]" />
              Remote data recovery lab
            </span>
            <h1 className="h-display mt-7">Deleted doesn&apos;t always mean <span className="gradient-text">gone.</span></h1>
            <p className="lead mt-7 max-w-xl">We recover files from formatted, corrupted and accidentally wiped drives. Remotely, while you watch, without your laptop or drive ever leaving your home.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ChatButtons />
              <Link href="/how-it-works" className="btn btn-ghost max-sm:w-full">How it works<Icon name="arrow" /></Link>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="container-x relative pb-16">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([icon, title, text, tone]) => (
              <div key={title} className="flex items-center gap-4 bg-surface p-5">
                <Icon name={icon} className={`h-6 w-6 flex-none ${tone}`} />
                <div><div className="text-sm font-semibold">{title}</div><div className="text-xs text-muted">{text}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section tone="alt">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Sound familiar?" title="If your screen says one of these, we should talk." lead="These are logical errors. The drive still works, but the data on it has become invisible or unreadable. That is exactly what we fix." />
            <Reveal><Link href="/services" className="btn btn-ghost">Everything we recover<Icon name="arrow" /></Link></Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_40px_80px_-40px_rgba(0,0,0,.9)]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2a3346]" /><span className="h-2.5 w-2.5 rounded-full bg-[#2a3346]" /><span className="h-2.5 w-2.5 rounded-full bg-[#2a3346]" />
                <span className="ml-3 font-mono text-xs text-dim">system messages</span>
              </div>
              <ul className="divide-y divide-line font-mono text-[.8rem] leading-relaxed">
                {errors.map((e) => (
                  <li key={e} className="flex gap-3 px-4 py-3.5 text-slate-300"><Icon name="alert" className="mt-0.5 h-4 w-4 flex-none text-warn" /><span className="whitespace-pre-wrap">{e}</span></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Any storage device" title="If it stores files and your computer can still see it, we can work on it." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {devices.map(([icon, title, text], i) => (<FeatureCard key={title} icon={icon} title={title} delay={(i % 3) * 0.06}>{text}</FeatureCard>))}
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <div className="card relative grid items-center gap-10 overflow-hidden p-7 md:p-12 lg:grid-cols-[1.1fr_.9fr]" style={{ background: "radial-gradient(520px 300px at 100% 0%, rgba(255,110,199,.28), transparent 70%), radial-gradient(520px 300px at 0% 100%, rgba(47,230,255,.2), transparent 70%), linear-gradient(160deg, rgba(124,110,255,.22), rgba(60,120,255,.06))" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--color-pink)" }}>Recovery software</span>
              <h2 className="h-section mt-4">Rather do it yourself? We sell the software too.</h2>
              <p className="lead mt-5">Whatever recovery software your situation calls for, we can supply it. Tell us the problem first and we&apos;ll point you to the tool that fits, so you don&apos;t pay for one that can&apos;t solve it.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/software" className="btn btn-primary">Browse software<Icon name="arrow" /></Link>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {software.map((s) => (<li key={s} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">{s}</li>))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section tone="alt">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal><div className="iso" aria-hidden="true"><div className="iso-inner">
            <div className="plate plate-disk" style={{ "--i": 0 } as React.CSSProperties} />
            <div className="plate plate-fs" style={{ "--i": 1 } as React.CSSProperties} />
            <div className="plate plate-files" style={{ "--i": 2 } as React.CSSProperties} />
          </div></div></Reveal>
          <div>
            <SectionHead eyebrow="Logical vs physical" title="A drive has layers. We work on the ones software can reach." lead="When the hardware is healthy but the structure on top of it breaks, your files are usually still there, just no longer listed." />
            <Reveal>
              <ul className="divide-y divide-line border-y border-line">
                {layers.map((l) => (
                  <li key={l.title} className="flex gap-4 py-5">
                    <span className={`mt-1.5 h-3 w-3 flex-none rounded-[4px] ${l.dot}`} />
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-semibold">{l.title}
                        <span className={`rounded-md px-2 py-0.5 font-mono text-[.65rem] font-normal uppercase tracking-wider ${l.ok ? "bg-ok/10 text-ok" : "bg-bad/10 text-bad"}`}>{l.badge}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="From your home" title="Four steps. You never pack a box." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <Section className="!pt-0"><FirstAid /></Section>
      <Cta />
    </>
  );
}
