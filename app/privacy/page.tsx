import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero, Section } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Privacy & security",
  description: "How we protect your data and your computer during a remote recovery session.",
};

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy & security" title="Letting someone into your computer takes trust. Here is how we earn it." lead="These are the rules we follow in every remote session and with every message you send us." />
      <Section>
        <div className="prose-x mx-auto max-w-3xl">
          <h2>During a remote session</h2>
          <ul>
            <li><strong>You are in control.</strong> A session only begins when you start it and accept our connection. You can end it at any moment by closing the remote-desktop app.</li>
            <li><strong>Everything is visible.</strong> All work happens on your screen, where you can watch it.</li>
            <li><strong>We stay on task.</strong> We access the affected drive, the destination drive and the recovery tools. We do not open or browse your other files, accounts or applications.</li>
            <li><strong>We don&apos;t write to the affected drive.</strong> Recovered data is saved to a different drive that you provide.</li>
            <li><strong>Access ends with the session.</strong> We keep no standing way into your computer. You are free to uninstall the remote-desktop app afterwards, and we recommend it.</li>
          </ul>
          <h2>Your files</h2>
          <ul>
            <li>Your recovered files stay on your own devices. We do not upload, copy or retain them.</li>
            <li>To confirm a recovery worked, we may need to open a small number of files to check they are intact. We ask you first, and you choose which ones.</li>
          </ul>
          <h2>Information you share with us</h2>
          <ul>
            <li>When you message us on WhatsApp or Telegram, we receive your phone number or username and whatever you write or send. Those conversations are also subject to the privacy policies of WhatsApp and Telegram.</li>
            <li>We use this information only to assess your case, carry out the recovery and stay in touch about it.</li>
            <li>We do not sell or share your information with third parties.</li>
            <li>The form on our contact page does not send anything to our website. It only prepares a message in your own chat app.</li>
          </ul>
          <h2>This website</h2>
          <p>This site does not use tracking or advertising cookies.</p>
          <h2>Questions</h2>
          <p>If you want to know more about how we handle your data, or want us to delete our conversation history with you, <Link href="/contact">message us</Link>.</p>
        </div>
      </Section>
      <Cta title="Comfortable? Let's talk about your drive." />
    </>
  );
}
