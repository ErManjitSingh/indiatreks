export const siteConfig = {
  name: "India Holiday Destinations",
  shortName: "IHD Treks",
  tagline: "Explore India's Most Incredible Treks",
  description:
    "India's premium trekking platform for Himalayan adventures, weekend getaways, winter expeditions, and curated camping experiences.",
  url: "https://treks.indiaholidaydestination.com",
  /** Brand home — logo clicks go here */
  parentUrl: "https://indiaholidaydestination.com/",
  ogImage: "/images/og-default.jpg",
  locale: "en_IN",
  currency: "INR",
  phone: "+91 89887 69444",
  email: "indiaholidaydestinations.in@gmail.com",
  enquiryEmail: "indiaholidaydestinations.in@gmail.com",
  whatsapp: "918988769444",
  address: {
    line1: "India Holiday Destinations",
    line2: "Adventure Hub, Himalayan Trails",
    city: "Delhi NCR",
    country: "India",
  },
  social: {
    instagram: "https://instagram.com/indiaholidaydestinations",
    facebook: "https://facebook.com/indiaholidaydestinations",
    youtube: "https://youtube.com/@indiaholidaydestinations",
    twitter: "https://x.com/ihdtreks",
    linkedin: "https://linkedin.com/company/indiaholidaydestinations",
  },
} as const;

export type SiteConfig = typeof siteConfig;
