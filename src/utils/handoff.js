/**
 * Builds an official WhatsApp click-to-chat URL with prefilled message.
 * Note: WhatsApp Web / App URLs cannot attach binary files programmatically;
 * customers attach selected files inside the opened WhatsApp chat.
 */
export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

/**
 * Builds a mailto: URL for frontend email handoff.
 * Note: mailto: opens the user's email client with prefilled subject & body;
 * binary attachments must be added manually inside the email client unless an email API is configured.
 */
export function buildMailtoUrl(email, subject, body) {
  const cleanEmail = String(email || '').trim();
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject || '')}&body=${encodeURIComponent(
    body || ''
  )}`;
}

export function buildTelUrl(phone) {
  const cleanPhone = String(phone || '').replace(/[^\d+]/g, '');
  return `tel:${cleanPhone}`;
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
}
