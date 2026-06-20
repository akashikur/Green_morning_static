export const SITE_NAME = "Green Mornings";
export const LOGO_PATH = "/green_background.jpg";

// Update this with your WhatsApp business number (country code, no + or spaces)
// Example: 919876543210 for India
export const WHATSAPP_NUMBER = "6383191610";

export const WHATSAPP_MESSAGES = {
  order: "Hi Green Morning! I would like to order fresh groceries.",
  category: (name) => `Hi Green Morning! I want to browse ${name} items.`,
  product: (name) => `Hi Green Morning! I would like to order: ${name}`,
};

export function getWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
