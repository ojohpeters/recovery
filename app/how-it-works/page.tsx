import type { Metadata } from "next";
import Link from "next/link";
import { Cta, FeatureCard, PageHero, Section, SectionHead } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "How it works",
  description: "From first message to files back: how a remote data recovery session works, what you need, and how you stay in control.",
};

const steps: [string, string][] = [
  ["You message us", "Write to us on WhatsApp or Telegram. Tell us the type of device, roughly how big it is, what happened and what you've tried since. Screenshots of any error message help a lot."],
  ["We assess your case", "We ask a few follow-up questions and tell you whether it looks like a logical problem we can work on remotely. If it sounds physical, we tell you that instead, so you can take it to a hands-on lab before more damage is done."],
  ["You get a quote", "Before any work starts, you'll know what it costs. You decide whether to go ahead."],
  ["We prepare together", "You connect the affected drive to a working computer and plug in a second drive with enough free space for the recovered files. We guide you through installing a remote-desktop app, step by step in the chat."],
  ["The remote session", "You grant access and we connect. We scan the drive, rebuild what's damaged and locate your files, all on your screen. Deep scans of large drives can take hours, so the computer needs to stay on and awake."],
  ["You check your files", "Recovered files are saved to your second drive. You open them and confirm the ones that matter are there and working."],
  ["We disconnect", "The session ends and you can uninstall the remote-desktop app. Your files and both drives never left your hands."],
];

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="A recovery session, from first message to files back." lead="Everything happens over a chat and a remote connection that you start and you can end. Here is the whole process." />
      <Section>
        <ol className="relative mx-auto max-w-3xl">
          <span className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-violet via-brand to-cyan opacity-60" aria-hidden="true" />
          {steps.map(([title, text], i) => (
            <li key={title} className="relative pb-10 pl-16 last:pb-0"><Reveal>
              <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet to-brand font-mono text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(122,92,255,.9)]">{i + 1}</span>
              <h2 className="pt-1.5 text-xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </Reveal></li>
          ))}
        </ol>
      </Section>
      <Section tone="alt">
        <SectionHead eyebrow="Before the session" title="What you'll need." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon="laptop" title="A working computer">Windows, Mac or Linux. If the affected computer won&apos;t boot, a second computer or a boot USB we help you make.</FeatureCard>
          <FeatureCard icon="chat" title="A stable connection" delay={0.06}>Internet that can hold a remote session. Steady matters more than fast.</FeatureCard>
          <FeatureCard icon="hdd" title="A second drive" delay={0.12}>Somewhere safe for recovered files, with at least as much free space as the data you want back.</FeatureCard>
          <FeatureCard icon="eye" title="Some time" delay={0.18}>Scans take a while. You don&apos;t need to watch, but the computer must stay powered and awake.</FeatureCard>
        </div>
      </Section>
      <Section>
        <SectionHead eyebrow="You stay in control" title="Our rules for every session." />
        <div className="grid gap-4 md:grid-cols-3">
          <FeatureCard icon="shield" title="Only with your permission">We can&apos;t connect unless you start the session and accept it. You can close it at any second.</FeatureCard>
          <FeatureCard icon="eye" title="Only what the job needs" delay={0.06}>We work on the affected drive and the recovery tools. We don&apos;t browse your other files.</FeatureCard>
          <FeatureCard icon="home" title="Your data stays local" delay={0.12}>Recovered files go from your drive to your other drive. They are not uploaded to us.</FeatureCard>
        </div>
        <Reveal className="mt-8"><Link href="/privacy" className="btn btn-ghost">Privacy &amp; security<Icon name="arrow" /></Link></Reveal>
      </Section>
      <Cta title="Ready when you are." text="Start with a message. There's no commitment in asking." />
    </>
  );
}
