export default function WhatsAppButton({ message = 'Hello Tagoum Aviation, I would like to enquire about your aircraft and aviation services.' }: { message?: string }) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '27645531866';
  return <a className="whatsapp-float" href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" aria-label="Chat with Tagoum Aviation on WhatsApp">◔ <span>WhatsApp</span></a>;
}
