import type { Metadata } from "next";
import { Cta, FeatureCard, PageHero, Section, SectionHead } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "A data recovery lab that comes to you. Why we work remotely and the principles we stick to.",
};

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="A recovery lab without the waiting room." lead="We do one thing: bring back data from drives that still work but stopped making sense. And we do it without asking you to hand anything over." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal><span className="eyebrow">Why remote</span><h2 className="h-section mt-4">Software and skill travel well. Your drive doesn&apos;t have to.</h2></Reveal>
          <Reveal delay={0.1} className="prose-x">
            <p>Losing files is stressful enough. Traditional recovery adds a second worry: packing your drive, with everything personal on it, into a box and sending it to strangers for days or weeks.</p>
            <p>For physical damage, that trip can&apos;t be avoided. But a large share of data loss has nothing to do with broken hardware. Someone formatted the wrong drive. A USB stick was pulled out too early. An update went wrong and a partition disappeared.</p>
            <p>These are logical problems, and logical problems are solved with software and skill. So we built a lab that comes to you. You stay at your desk, your drive stays in your computer, and you watch the work happen.</p>
          </Reveal>
        </div>
      </Section>
      <Section tone="alt">
        <SectionHead eyebrow="Principles" title="What we stick to." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon="eye" title="Honesty first">If your case isn&apos;t recoverable, or isn&apos;t right for remote work, we say so at the start.</FeatureCard>
          <FeatureCard icon="shield" title="Do no harm" delay={0.06}>We never write to the drive we&apos;re recovering from. The first rule is not making things worse.</FeatureCard>
          <FeatureCard icon="home" title="Your data is yours" delay={0.12}>It stays on your devices from start to finish. We don&apos;t copy it, keep it or look through it.</FeatureCard>
          <FeatureCard icon="chat" title="Plain language">You&apos;ll always understand what we&apos;re doing and why.</FeatureCard>
          <FeatureCard icon="layers" title="Focused on logical recovery" delay={0.06}>We stay in the lane we&apos;re good at, and point you elsewhere when you need a clean-room lab.</FeatureCard>
          <FeatureCard icon="tag" title="Clear cost up front" delay={0.12}>You get a quote before work begins, and you decide.</FeatureCard>
        </div>
      </Section>
      <div className="pt-12 md:pt-16"><Cta title="Let's see what we can bring back." /></div>
    </>
  );
}
