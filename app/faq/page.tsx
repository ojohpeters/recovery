import type { Metadata } from "next";
import { Cta, PageHero, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Honest answers about remote data recovery: success chances, SSDs, formatted drives, safety and cost.",
};

const groups: { title: string; items: [string, string][] }[] = [
  { title: "The basics", items: [
    ["What is a logical error?", "It means the storage device itself works, but the information on it has become unreachable: files were deleted, the drive was formatted, a partition went missing or the file system got corrupted. The data is often still physically there. A physical error means the hardware is broken, such as a failed motor, damaged heads or burnt electronics."],
    ["How can you recover data without having the drive?", "Logical recovery is done with software. Through a remote-desktop connection we operate recovery tools on your computer exactly as we would if the drive sat on our bench. The only difference is that it stays on yours."],
    ["Which devices do you work with?", "Laptops, desktop PCs, internal and external hard drives, SSDs, USB flash drives and memory cards. If it stores files and a computer can detect it, we can look at it."],
    ["Can you recover files from my computer's main drive?", "Often, yes. It takes more care, because a running system keeps writing to its own drive and can overwrite lost files. Use the computer as little as possible and message us. We'll guide you to the safest approach, which may involve a second computer or a boot USB."],
  ]},
  { title: "Chances of success", items: [
    ["Can you guarantee you'll get my files back?", "No, and nobody honestly can. It depends on what happened and what has been written to the drive since. What we can promise is a straight assessment before we start and our full effort during the session."],
    ["I formatted the drive. Is everything gone?", "Usually not. A quick format clears the index, not the files themselves. As long as you haven't filled the drive with new data, there is often a lot to recover. A full format that overwrites the whole drive is a different story."],
    ["I deleted files from an SSD. Can those come back?", "This is the hardest case. Most modern internal SSDs use a feature called TRIM that erases deleted data shortly after deletion, and when that has happened the files can't be recovered by anyone. Formatted or corrupted SSDs, lost partitions and externally connected SSDs frequently have better odds. Message us quickly and we'll tell you where you stand."],
    ["I already tried recovery software and it didn't work. Is it too late?", "Not necessarily. Tell us which tool you used and where you saved its results. If nothing was written back onto the affected drive, your chances are usually unchanged."],
    ["My drive makes clicking noises or isn't detected at all.", "That is a physical fault. Please power it off and don't keep retrying, since that can make things worse. It needs a hands-on lab with a clean room, and we can't help remotely with this one."],
  ]},
  { title: "The session", items: [
    ["Is it safe to give you remote access?", "You start the session, you watch everything on your screen, and you can end it instantly. We touch only the affected drive and the recovery tools. When we finish, you can uninstall the remote-desktop app."],
    ["How long does it take?", "It depends on the size and state of the drive. A small USB stick can be done in under an hour. A deep scan of a large hard drive can run for many hours. We'll give you an estimate once we've seen the drive."],
    ["What do I need on my side?", "A working computer, a stable internet connection, the affected device connected to it, and a second drive with enough free space for the recovered files."],
    ["Do you upload or keep my files?", "No. Recovered files are saved from your drive straight to your other drive. Nothing is copied to us."],
  ]},
  { title: "Software", items: [
    ["Do you offer recovery software?", "Yes. If you prefer to do the recovery yourself, you can get the professional tools we work with, including R-Studio, Stellar Phoenix, Parted Magic, Paladin and EaseUS Partition Master, for $5 a day. Tell us what happened and which system you use, and we'll recommend the right one first."],
    ["Should I buy software or book a remote session?", "Software suits simple cases, such as recently deleted files or a quick-formatted USB stick, when you're comfortable following instructions. A remote session is the better choice when the data is important, the drive shows as RAW, a partition is missing, or you've already tried a tool without success."],
    ["Where should I install recovery software?", "Never on the drive you lost files from. Installing there can overwrite the very files you want back. Install it on a different drive, and save recovered files to a different drive too."],
  ]},
  { title: "Cost", items: [
    ["How much does it cost?", "Every case is different, so we quote per case. Message us with the details and you'll get a price before any work begins. A full price guide is coming to this site soon."],
  ]},
];

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="What people ask before they trust us with their drive." lead="Plain answers, including the ones that aren't good news." />
      <Section>
        <div className="mx-auto grid max-w-4xl gap-14">
          {groups.map((g) => (
            <Reveal key={g.title}>
              <div className="grid gap-4 md:grid-cols-[13rem_1fr]">
                <h2 className="eyebrow self-start pt-6">{g.title}</h2>
                <div className="faq border-t border-line">
                  {g.items.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Cta title="Didn't find your question?" text="Ask us directly. You'll get a reply from a person who does this work." />
    </>
  );
}
