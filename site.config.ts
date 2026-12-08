import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Doggy & Doggy Pet Salon & Spa",
  shortName: "Doggy & Doggy",
  tagline: "Cage free dog and cat grooming in Markham.",
  category: "Pet grooming salon",
  schemaType: "LocalBusiness",
  area: "Markham, ON",
  siteUrl: "https://doggy-and-doggy-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Pet salon and spa in Markham",
    headline: "Cage free grooming for happy dogs and cats",
    subhead: "Doggy & Doggy Pet Salon & Spa is a cage free grooming salon in Markham for dogs and cats. Every groom is done with care, so your pet leaves looking and feeling their best. Christmas is coming, so book a groom and have your dog looking extra gorgeous for the holidays.",
    primaryCta: { label: "Call or DM to book", href: "https://ig.me/m/groom_doggydoggy" },
    images: [
      { src: "/images/post-5.jpg", alt: "A freshly groomed white fluffy dog wearing a red bandana at Doggy & Doggy", width: 1440, height: 1440 },
      { src: "/images/post-12.jpg", alt: "A freshly groomed beagle with an orange bandana beside a Christmas tree at Doggy & Doggy", width: 3024, height: 3991 },
      { src: "/images/post-2.jpg", alt: "Two fluffy dogs in red sweaters sitting on a festive bed at Doggy & Doggy", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Dog grooming",
    "Cat grooming",
    "Cage free grooming",
    "Holiday grooms for Christmas",
  ],

  about: {
    title: "Welcome to Doggy & Doggy",
    body: [
      "Doggy & Doggy Pet Salon & Spa is a cage free pet grooming salon in Markham for dogs and cats. Our journal is full of freshly groomed pups in festive bandanas, ready for the holidays.",
      "Happy groomers, happy doggies. Call 647-882-6318 or send a DM on Instagram to book a groom.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A freshly groomed white fluffy dog wearing a red bandana at Doggy & Doggy", width: 1440, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Grooming services",
    variant: "list",
    showPrices: false,
    priceNote: "Call 647-882-6318 or DM on Instagram to book and ask about prices.",
    groups: [
      {
        title: "Grooming",
        items: [
          { name: "Dog grooming", description: "Fresh, fluffy grooms for dogs of all sizes." },
          { name: "Cat grooming", description: "Gentle grooming for cats." },
          { name: "Cage free grooming", description: "A cage free salon, so pets can relax while they are groomed." },
          { name: "Holiday grooming", description: "Get your dog looking extra gorgeous for Christmas." },
        ],
      },
    ],
    footnote: "Markham, ON. Cage free.",
  },

  gallery: {
    title: "Recent grooms",
    items: [
      { src: "/images/post-5.jpg", width: 1440, height: 1440, alt: "A freshly groomed white fluffy dog wearing a red bandana at Doggy & Doggy", caption: "A fluffy white groom", href: "https://www.instagram.com/p/DggjCcSDh6x/" },
      { src: "/images/post-12.jpg", width: 3024, height: 3991, alt: "A freshly groomed beagle with an orange bandana beside a Christmas tree at Doggy & Doggy", caption: "A beagle groom", href: "https://www.instagram.com/p/DgHZzmIpTS8/" },
      { src: "/images/post-17.jpg", width: 1440, height: 1913, alt: "A small black dog with a red bandana in the festive salon at Doggy & Doggy", caption: "A festive groom", href: "https://www.instagram.com/p/DgCbpzzpcCw/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "Two fluffy dogs in red sweaters sitting on a festive bed at Doggy & Doggy", caption: "Festive pups", href: "https://www.instagram.com/p/Dggn73_u5Ia/" },
      { src: "/images/post-16.jpg", width: 1440, height: 1914, alt: "A small black dog with a red bandana beside a decorated Christmas tree at Doggy & Doggy", caption: "A holiday groom", href: "https://www.instagram.com/p/DgCbpzzpcCw/" },
      { src: "/images/post-4.jpg", width: 1440, height: 1440, alt: "A white dog on a red bench in front of a lit Christmas tree at Doggy & Doggy", caption: "Christmas at the salon", href: "https://www.instagram.com/p/DggjCcSDh6x/" },
      { src: "/images/post-14.jpg", width: 3024, height: 3991, alt: "A freshly groomed beagle beside a white chair and Christmas tree at Doggy & Doggy", caption: "A beagle by the tree", href: "https://www.instagram.com/p/DgHZzmIpTS8/" },
      { src: "/images/post-13.jpg", width: 3024, height: 3991, alt: "A beagle with an orange bandana beside a chair with a Christmas doll at Doggy & Doggy", caption: "A festive beagle", href: "https://www.instagram.com/p/DgHZzmIpTS8/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "groom_doggydoggy",
    embeds: ["https://www.instagram.com/p/DggjCcSDh6x/", "https://www.instagram.com/p/DgHZzmIpTS8/", "https://www.instagram.com/p/Dggn73_u5Ia/"],
  },

  order: {
    label: "How to book",
    title: "Book a groom",
    intro: "Call 647-882-6318 or send a DM on Instagram to book a groom. Doggy & Doggy Pet Salon & Spa is a cage free salon in Markham for dogs and cats.",
    headerCtaLabel: "Book a groom",
    dmMessage: "Hi Doggy & Doggy! I would like to book a groom.\nPet type and breed:\nPreferred date:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/groom_doggydoggy" },
      { label: "Call 647-882-6318", href: "tel:+16478826318" },
    ],
    note: "Markham, ON. Cage free.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book a groom?", a: "Call 647-882-6318 or send a DM on Instagram." },
    { q: "Do you groom cats?", a: "Yes, we groom dogs and cats." },
    { q: "Is the salon cage free?", a: "Yes, we are a cage free grooming salon in Markham." },
  ],

  contact: {
    title: "Contact",
    area: "Markham, ON",
    phone: "647-882-6318",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/groom_doggydoggy/" },
    ],
  },

  seo: {
    title: "Doggy & Doggy Pet Salon & Spa | Cage free pet grooming in Markham",
    description: "Cage free dog and cat grooming in Markham. Holiday grooms for Christmas. Call 647-882-6318 or DM on Instagram to book.",
    keywords: ["Doggy & Doggy", "pet grooming Markham", "dog grooming Markham", "cat grooming Markham"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
