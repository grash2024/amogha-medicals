import { whatsappLink } from "./pharmacy";

function internationalNumber(value = "") {
  const digits = value.replace(/[\s()+-]/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
}

export const phone = internationalNumber(process.env.PHARMACY_PHONE);
export const whatsapp = internationalNumber(process.env.PHARMACY_WHATSAPP);
export const hours = process.env.PHARMACY_HOURS?.trim();
export const phoneLink = phone ? `tel:+${phone}` : "#store-details";
export const orderLink = whatsapp
  ? whatsappLink(whatsapp, "Hello Amogha Medicals, I’d like to check if my medicines are available.")
  : "#store-details";
