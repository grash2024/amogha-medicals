export const pharmacyName = "Amogha Medicals";
export const address = "FWG8+PJ3, Budihal Rd, Shivaji Nagar, Davangere, Karnataka 577001";
export const mapQuery = encodeURIComponent(`${pharmacyName}, ${address}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
