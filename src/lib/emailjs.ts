/**
 * EmailJS configuration. All of these keys are *public* by design and safe to
 * ship in the client bundle (EmailJS validates the allowed domain server-side).
 * Set them in `.env` locally or in the Vercel project's Environment Variables.
 */
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
};

/** True only when every required EmailJS key is present. */
export const isEmailjsConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey
);
