/** True when the contact form can actually deliver messages (see api/contact/route.ts). */
export function isContactDeliveryConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
}
