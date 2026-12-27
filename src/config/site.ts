export const siteConfig = {
  name: "Hindustan Multi Services",
  tagline: "Quality • Safety • Service | Since 2016",
  description:
    "Modern Safety & Space-Saving Solutions for Your Home. Invisible Grills, Pleated Mosquito Mesh, Crystal Folding Doors, Blinds, Cloth Drying Systems and Safety Nets — manufacturing and installation in Pune, PCMC and Lonavala.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hindustanmultiservices.com",
  phone: "+918446688226",
  phoneDisplay: "+91 84466 88226",
  whatsapp: "918446688226",
  email: "",
  googleMapsUrl: "https://maps.app.goo.gl/49ugVJyMsFzPXwhw7",
  address: {
    area: "Dhayari",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
  },
  serviceAreas: ["Pune", "PCMC", "Lonavala"],
  established: 2016,
  siteVisitCharge: 500,
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;
