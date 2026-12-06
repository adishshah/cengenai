/* Central configuration — fill VERIFIED details before launch.
   Values marked PLACEHOLDER are not real and must be replaced.
   An empty string hides the matching button/section entirely. */
export const CONFIG = {
  SITE_URL: "",              // set via go-live script once the domain is live (https://cengenai.in)
  BUSINESS_EMAIL: "connect@cengenai.in", // PLACEHOLDER — replace with the real inbox before launch
  WHATSAPP_NUMBER: "919879000000",       // PLACEHOLDER — digits with country code
  BOOKING_URL: "",           // e.g. https://cal.com/cengenai — empty hides the booking button
  LINKEDIN_URL: "",          // empty hides the LinkedIn link
  FOUNDER_NAME: "Adish Shah",
  FOUNDER_BIO:
    "Founder of Cengen AI. A tech enthusiast with a deep interest in making things more efficient — and in cutting the raw cost of the economy's total throughput, by an amount he believes could reach 20%. He leads every Cengen engagement hands-on, from the first process map to the live system.",
  LOCATION: "Surat, Gujarat, India",
};

export const EMAIL_OK = /^\S+@\S+\.\S+$/.test(CONFIG.BUSINESS_EMAIL);
export const WHATSAPP_OK = /^\d{8,}$/.test(CONFIG.WHATSAPP_NUMBER);
export const URL_OK = (u) => /^https:\/\//.test(u);

export const LINKS = {
  email: EMAIL_OK ? `mailto:${CONFIG.BUSINESS_EMAIL}` : "",
  whatsapp: WHATSAPP_OK
    ? `https://wa.me/${CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "")}`
    : "",
  booking: URL_OK(CONFIG.BOOKING_URL) ? CONFIG.BOOKING_URL : "",
  linkedin: URL_OK(CONFIG.LINKEDIN_URL) ? CONFIG.LINKEDIN_URL : "",
};

export const CONTACT_AVAILABLE = Boolean(LINKS.email || LINKS.whatsapp || LINKS.booking);
