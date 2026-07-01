/**
 * Web3Forms configuration — a free, no-backend form-to-email service.
 *
 * Get a free access key at https://web3forms.com by entering the restaurant
 * owner's email (that inbox is where every submission is delivered). The key
 * is public by design and safe to ship in the client bundle.
 */
export const web3formsConfig = {
  accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '',
  endpoint: 'https://api.web3forms.com/submit',
};

/** True only when the access key is present. */
export const isContactConfigured = Boolean(web3formsConfig.accessKey);
