import { isPlaceholder, wedding, type WeddingEvent } from '../config/wedding';

export function mapsLink(event: WeddingEvent): string {
  if (event.mapsUrl.trim()) return event.mapsUrl.trim();
  const query = isPlaceholder(event.venueName) ? event.address : `${event.venueName}, ${event.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Numbers guests can call, each with a tel: link. Skips placeholders. */
export function phoneLinks(): { name: string; phone: string; href: string }[] {
  return wedding.contact.phones
    .filter(({ phone }) => !isPlaceholder(phone) && phone.replace(/\D/g, '').length >= 6)
    .map(({ name, phone }) => ({ name, phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` }));
}
