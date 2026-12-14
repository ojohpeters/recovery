import type { Metadata } from "next";
import { Cta, FeatureCard, FirstAid, PageHero, Section, SectionHead } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Deleted files, formatted drives, lost partitions and RAW file systems on laptops, hard drives, SSDs, USB sticks and memory cards.",
};

const situations: [string, string, string][] = [
  ["trash", "Deleted files", "Files or folders removed by mistake, Shift+Delete, or an emptied Recycle Bin or Trash."],
  ["format", "Formatted drives", "Quick-formatted the wrong drive, card or partition, or reinstalled the system over your data."],
  ["partition", "Lost or deleted partitions", "A drive letter that vanished, space showing as “Unallocated”, or an overwritten partition table."],
  ["alert", "RAW & corrupted file systems", "“You need to format the disk”, “not accessible”, or a drive that suddenly shows as RAW or 0 bytes."],
  ["boot", "Computer won't start", "The system fails to boot because of a software fault, but the drive is healthy and your files are inside."],
  ["eject", "Interrupted transfers", "Power cut, unplugged without ejecting, or a move that stopped halfway and left files missing."],
];

const devices: [string, string, string, string[]][] = [
  ["laptop", "Laptops & PCs", "Windows, macOS and Linux computers, including the main system drive.", ["Windows", "macOS", "Linux"]],
  ["hdd", "Hard disk drives", "Internal 2.5″ and 3.5″ drives and external USB hard drives.", ["SATA", "USB"]],
  ["ssd", "Solid-state drives", "SATA and NVMe SSDs, internal or in an enclosure.", ["SATA", "NVMe", "M.2"]],
  ["usb", "Flash drives", "USB sticks and pen drives of any size.", ["USB-A", "USB-C"]],
  ["sd", "Memory cards", "Cards from cameras, drones, dashcams and phones, connected with a card reader.", ["SD", "microSD", "CF"]],
  ["layers", "File systems", "The common formats used by Windows, Mac and Linux machines and by removable media.", ["NTFS", "exFAT", "FAT32", "APFS", "HFS+", "ext4"]],
];

const yes = ["The device powers on and is detected by a computer", "Files were deleted or the drive was formatted", "A partition disappeared or shows as unallocated", "The drive shows as RAW or asks to be formatted", "The system won't boot but the drive is healthy", "You have a working computer and an internet connection"];
const no = ["Clicking, grinding, beeping or drives that don't spin", "Devices not detected by any computer", "Dropped, burnt, bent or water-damaged devices", "Files already overwritten by new data", "Drives that were securely erased or zero-filled", "Encrypted files where the password or key is lost"];

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Logical data recovery for almost anything that stores files." lead="If the device still powers on and your computer can detect it, there is a good chance the problem is logical. Here is what that covers, and where the limits are." />
      <Section>
        <SectionHead eyebrow="Situations" title="What went wrong?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {situations.map(([icon, title, text], i) => (<FeatureCard key={title} icon={icon} title={title} delay={(i % 3) * 0.06}>{text}</FeatureCard>))}
        </div>
      </Section>
      <Section tone="alt">
        <SectionHead eyebrow="Devices" title="What is it stored on?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {devices.map(([icon, title, text, tags], i) => (<FeatureCard key={title} icon={icon} title={title} tags={tags} delay={(i % 3) * 0.06}>{text}</FeatureCard>))}
        </div>
      </Section>
      <Section>
        <SectionHead eyebrow="Straight talk" title="What remote recovery can and can't do." lead="We would rather tell you no in the first five minutes than waste your time. If your case needs a hands-on lab, we'll say so." />
        <div className="grid gap-4 md:grid-cols-2">
          {[{ title: "A good fit for us", items: yes, ok: true }, { title: "Not possible remotely", items: no, ok: false }].map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <div className={`card h-full p-7 ${col.ok ? "border-t-2 border-t-ok" : "border-t-2 border-t-bad"}`}>
                <h3 className="text-lg font-semibold tracking-tight">{col.title}</h3>
                <ul className="mt-5 divide-y divide-line">
                  {col.items.map((t) => (
                    <li key={t} className="flex gap-3 py-3 text-sm text-muted"><Icon name={col.ok ? "check" : "x"} className={`mt-0.5 h-4 w-4 flex-none ${col.ok ? "text-ok" : "text-bad"}`} />{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section className="!pt-0"><FirstAid /></Section>
      <Cta title="Not sure which side your case falls on?" text="Describe it in a message. A few details are usually enough for us to tell you whether remote recovery makes sense." />
    </>
  );
}
