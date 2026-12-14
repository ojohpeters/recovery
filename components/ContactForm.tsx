"use client";

import { useState, type FormEvent } from "react";
import { site, telegram, whatsapp } from "@/lib/site";
import { TelegramIcon, WhatsAppIcon } from "./Icon";

const devices = ["Laptop or PC main drive", "External hard drive", "Internal hard drive (HDD)", "SSD / NVMe", "USB flash drive", "Memory card (SD / microSD)", "Something else"];
const problems = ["I deleted files by mistake", "The drive was formatted", "A partition is missing", "It shows as RAW / asks to be formatted", "Files or folders are corrupted", "The computer won't start", "I'm not sure"];
const systems = ["Windows", "Mac", "Linux", "Not sure"];

/** Builds a chat message from the answers. Nothing is sent to a server. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [device, setDevice] = useState(devices[0]);
  const [problem, setProblem] = useState(problems[0]);
  const [os, setOs] = useState(systems[0]);
  const [details, setDetails] = useState("");
  const [line, setLine] = useState<string>(site.lines[0].digits);
  const [note, setNote] = useState("");

  function message() {
    const rows = [`Hi ${site.name}, I need help recovering data.`];
    if (name.trim()) rows.push(`Name: ${name.trim()}`);
    rows.push(`Device: ${device}`, `What happened: ${problem}`, `Computer I will use: ${os}`);
    if (details.trim()) rows.push(`Details: ${details.trim()}`);
    return rows.join("\n");
  }

  function sendWhatsapp(e: FormEvent) {
    e.preventDefault();
    window.open(whatsapp(line, message()), "_blank", "noopener");
  }

  async function sendTelegram() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(message());
      copied = true;
    } catch {}
    setNote(copied ? "Message copied. Paste it into the Telegram chat that just opened." : "Telegram is opening. Please describe your case in the chat.");
    window.open(telegram(line), "_blank", "noopener");
  }

  const label = "mb-2 block text-sm font-medium";

  return (
    <form onSubmit={sendWhatsapp} className="card p-6 md:p-9">
      <h2 className="text-2xl font-semibold tracking-tight">Describe your case</h2>
      <p className="mt-2 text-sm text-muted">This writes the message for you and opens your chat app. Nothing is sent until you press send there.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="f-name" className={label}>Your name <span className="font-normal text-dim">(optional)</span></label>
          <input id="f-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="f-device" className={label}>Device</label>
          <select id="f-device" className="input" value={device} onChange={(e) => setDevice(e.target.value)}>{devices.map((d) => <option key={d}>{d}</option>)}</select>
        </div>
        <div>
          <label htmlFor="f-problem" className={label}>What happened?</label>
          <select id="f-problem" className="input" value={problem} onChange={(e) => setProblem(e.target.value)}>{problems.map((d) => <option key={d}>{d}</option>)}</select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-os" className={label}>Computer you will use for the session</label>
          <select id="f-os" className="input" value={os} onChange={(e) => setOs(e.target.value)}>{systems.map((d) => <option key={d}>{d}</option>)}</select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-details" className={label}>Anything else we should know?</label>
          <textarea id="f-details" className="input" placeholder="Drive size, which files matter most, what you've tried so far" value={details} onChange={(e) => setDetails(e.target.value)} />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={label}>Send to</legend>
          <div className="flex flex-wrap gap-2.5">
            {site.lines.map((l) => (
              <label key={l.digits} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 font-mono text-sm transition-colors ${line === l.digits ? "border-brand bg-brand/10 text-white" : "border-line text-muted"}`}>
                <input type="radio" name="line" className="accent-[#4f8cff]" checked={line === l.digits} onChange={() => setLine(l.digits)} />
                {l.display}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-wa max-sm:flex-1"><WhatsAppIcon />Send on WhatsApp</button>
        <button type="button" className="btn btn-tg max-sm:flex-1" onClick={sendTelegram}><TelegramIcon />Send on Telegram</button>
      </div>
      <p role="status" aria-live="polite" className="mt-4 min-h-5 text-sm text-ok">{note}</p>
    </form>
  );
}
