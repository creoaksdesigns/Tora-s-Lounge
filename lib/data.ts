// Everything the client will change lives here: contact details, social links and the menu.

export type MenuItem = [name: string, description: string, price: number];

export const SITE = {
  name: "Tora's Lounge",
  address: "Noktel Apartments, 903 Awotesu Street, Jabi, Abuja",
  hours: "8am to midnight",
  // The lounge's WhatsApp number: digits only, with country code and no + or leading 0
  // (for example "2348012345678"). With a number, the booking details arrive pre-filled in the
  // chat and the guest only taps Send. While it is empty, the form falls back to the chat link below.
  whatsappNumber: "2348012345678" as string,
  whatsappLink: "https://wa.me/message/4AL54627UOMMG1",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Noktel+Apartments+903+Awotesu+Street+Jabi+Abuja",
};

// SAMPLE items and prices. Replace with the real menu when the client sends it.
export const MENU: Record<string, MenuItem[]> = {
  Drinks: [
    ["Chapman", "Fruity, fizzy and chilled", 3500],
    ["Zobo", "Hibiscus with ginger", 2500],
    ["Fresh fruit smoothie", "Ask for today's fruits", 4000],
    ["Mocktail of the day", "Ask your server", 4500],
    ["Soft drinks", "Bottle", 1000],
    ["Bottled water", "", 500],
  ],
  "Rice and sides": [
    ["Jollof rice", "Smoky party style", 3000],
    ["Fried rice", "With mixed vegetables", 3000],
    ["Spaghetti", "Stir-fried with peppers", 2500],
    ["Coleslaw", "Creamy and fresh", 1500],
  ],
  Proteins: [
    ["Fried chicken", "Per piece", 3500],
    ["Grilled fish", "Per piece", 6000],
    ["Peppered beef", "Per portion", 4000],
  ],
  "Small chops": [
    ["Small chops platter", "Puff puff, samosa, spring rolls", 7500],
    ["Yam fries", "With pepper sauce", 3500],
  ],
};

// Social profiles (shown in the footer). The icon for each name is in components/Footer.tsx.
export const SOCIALS: [name: string, url: string][] = [
  ["Instagram", "https://www.instagram.com/torasl0unge"],
  ["Snapchat", "https://snapchat.com/t/UB9rslrr"],
  ["TikTok", "https://www.tiktok.com/@toraslounge"],
  ["X", "https://x.com/toraslounge"],
];

export const naira = (n: number): string => "₦" + n.toLocaleString("en-NG");
