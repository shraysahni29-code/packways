export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13984.730155992353!2d77.02496388715817!3d28.803633700000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390da99af513a1c5%3A0x46505466c0c34e67!2sA-54%20sector%202%20bawana%20industrial%20area!5e0!3m2!1sen!2sin!4v1780999903581!5m2!1sen!2sin";

export const CONTACT_INFO = {
  phone: "+91-783 825 5699",
  phoneHref: "tel:+917838255699",
  email: "connect@packwaysindia.com",
  emailHref: "mailto:connect@packwaysindia.com",
  salesEmail: "connect@packwaysindia.com",
  salesHref: "mailto:connect@packwaysindia.com",
  address: {
    line1: "O-64, Sector-2, Bawana Industrial Area",
    line2: "Delhi - 110039, India",
    country: "India",
  },
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
} as const;

export const INQUIRY_TYPES = [
  "General Inquiry",
  "Request a Quote",
  "Tracking Support",
  "Partnership",
  "Careers",
] as const;

export const OFFICE_LOCATIONS = [
  {
    city: "Delhi",
    country: "India",
    type: "Head Office",
    address: "O-64, Sector-2, Bawana Industrial Area, Delhi - 110039",
  },
] as const;
