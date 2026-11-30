import { parseOpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Ten tiny canvases. Endless colour.";
export const introduction: string = "Gel, BIAB and classic manicures, unhurried pedicures and hand-painted nail art on South Congress. Bring a picture, or let us choose the shade.";
export const publicEmail: string = "hello@glossypetal.example";
export const publicPhone: string = "(512) 555-0148";
export const openingSchedule: string = "Tu-We 10:00–19:00; Th 10:00–20:00; Fr 10:00–19:00; Sa 09:00–17:00; Su 11:00–16:00";

// One line each for street, locality, region, postcode and country code.
export const postalAddress: string = "1406 South Congress Avenue\nAustin\nTX\n78704\nUS";

const [street, city, region, postalCode, country] = postalAddress.split('\n');
const locality = [city, [region, postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
const full = [street, locality].filter(Boolean).join(', ');

export const mapAddress = [full, country].filter(Boolean).join(', ');
export const emailHref = 'mailto:' + publicEmail;
export const phoneHref = 'tel:' + publicPhone.replace(/[^\d+]/g, '');
export const wordmark = site.name.replace(/\s+Nail Studio$/i, '');

export const business = {
  name: site.name,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: postalAddress ? { street, city, region, postalCode, country, full } : null,
  landmark: "A short stroll south of the Congress Avenue Bridge.",
  hours: parseOpeningHours(openingSchedule),
  priceRange: '$$',
  enquiries: {
    title: 'Ask about an appointment',
    introduction:
      'Send an enquiry for a solo set, a regular fill, a bridal party or a birthday group. We’ll reply to confirm a time.',
    replyNote:
      'Sending a message is an enquiry — times and quotes are arranged only when we reply by email.',
    usefulToInclude: [
      'The services you would like (for example “Gel Manicure + Accent Art”)',
      'Two or three preferred days and times',
      'Your preferred nail length and shape (almond, coffin, square, oval or stiletto)',
      'Any lookbook design name, or a description of your reference picture',
      'Whether you need a gel, BIAB or extension soak-off first',
      'Any allergies, sensitivities or a request for a gel patch test',
    ],
  },
};
