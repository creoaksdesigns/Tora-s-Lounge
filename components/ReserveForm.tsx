"use client";

import { useEffect, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { SITE } from "../lib/data";

// Cleans the number from lib/data.ts: keeps digits only, and turns a Nigerian 0801... into 234801...
function whatsappNumber(): string {
  let n = String(SITE.whatsappNumber || "").replace(/\D/g, "");
  if (n.length === 11 && n.startsWith("0")) n = "234" + n.slice(1);
  return n;
}

// On submit (or Enter in the message box) the booking details are turned into a message,
// the message is copied, and the lounge's WhatsApp chat opens.
export default function ReserveForm() {
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const n = new Date();
    setMinDate(new Date(n.getTime() - n.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const extra = String(f.get("extra") || "").trim();
    const text =
      `Hello Tora's Lounge, I'd like to reserve a table.\n` +
      `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nDate: ${f.get("date")}\n` +
      `Time: ${f.get("time")}\nGuests: ${f.get("guests")}` +
      (extra ? `\nNote: ${extra}` : "");
    // With the number, WhatsApp opens a chat with Tora's Lounge and the message is already typed in.
    // Without it, we open the lounge's chat link instead (it cannot carry text, so the message is
    // copied and the guest pastes it).
    const number = whatsappNumber();
    const link = number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : SITE.whatsappLink;

    setMessage(text);
    setUrl(link);
    setCopied(false);

    // Both calls must happen right here, inside the submit, or browsers may block them.
    // The copy is a backup in case WhatsApp does not fill in the message by itself.
    navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {});
    const win = window.open(link, "_blank");
    if (win) win.opener = null;
    else window.location.href = link; // pop-up blocked: go there in this tab instead
  }

  // Enter in the message box sends. Shift+Enter starts a new line.
  function onMessageKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit(); // runs the required-field checks first
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      /* clipboard blocked: the message is selectable text */
    }
  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>Date<input name="date" type="date" min={minDate} required /></label>
        <label>Time<input name="time" type="time" min="08:00" max="23:30" defaultValue="18:00" required /></label>
        <label className="full">
          Number of guests
          <select name="guests" defaultValue="2">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
          <span className="hint">The lounge takes up to 20 guests per booking.</span>
        </label>
        <label className="full">
          Anything we should know? (optional)
          <textarea name="extra" rows={3} onKeyDown={onMessageKeyDown} />
          <span className="hint">Press Enter to send on WhatsApp. Shift+Enter starts a new line.</span>
        </label>
        <div className="full row"><button className="btn" type="submit">Send on WhatsApp</button></div>
      </form>

      {message && (
        <div id="out" aria-live="polite">
          <p style={{ fontWeight: 700, marginBottom: 8 }}>Opening WhatsApp…</p>
          <pre id="msg">{message}</pre>
          <div className="row">
            <a className="btn" href={url} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
            <button className="btn ghost" type="button" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="hint" style={{ marginTop: 10 }}>
            {whatsappNumber()
              ? "Your details are filled in. Just tap Send in WhatsApp."
              : "If WhatsApp opens without your details, paste the message into the chat."}{" "}
            Your table is confirmed once we receive the 70% deposit.
          </p>
        </div>
      )}
    </div>
  );
}
