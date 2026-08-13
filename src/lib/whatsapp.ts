import { site } from '@/data/site';

/**
 * Pre-filled messages used by the WhatsApp CTAs, so every entry point opens a
 * chat with context about what the guest was looking at.
 */
export const whatsappMessages = {
  order: `Hi ${site.name}! I'd like to place an order.`,
  reserve: `Hi! I'd like to reserve a table at ${site.name}.`,
  enquiry: `Hi ${site.name}! I have a question.`,
} as const;

/** Builds a wa.me deep link with an optional pre-filled message. */
export function whatsappHref(message: string = whatsappMessages.order) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
