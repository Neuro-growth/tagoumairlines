'use client';
import { FormEvent, useState } from 'react';
export default function EnquiryForm({ aircraftName }: { aircraftName?: string }) {
  const [status, setStatus] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '27645531866';
    const message = `Tagoum Aviation enquiry\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nInterest: ${payload.interest || 'Not specified'}\nMessage: ${payload.message}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setStatus('Your enquiry has been prepared in WhatsApp. Review it and press Send to contact Tagoum Aviation.');
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <input name="name" placeholder="Full name" autoComplete="name" required />
    <div className="form-row"><input name="email" type="email" placeholder="Email address" autoComplete="email" required /><input name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required /></div>
    <input name="interest" placeholder="Aircraft / service of interest" defaultValue={aircraftName || ''} />
    <textarea name="message" placeholder="Tell us what you're looking for…" rows={4} required />
    <button className="button button-gold" type="submit">CONTINUE TO WHATSAPP <span>↗</span></button>
    <p className="form-status" aria-live="polite">{status}</p>
    <p className="privacy-note">Your details will be included in a WhatsApp message for you to review before sending.</p>
  </form>;
}
