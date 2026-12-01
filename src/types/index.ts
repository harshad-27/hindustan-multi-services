export type ProductSlug =
  | "invisible-grill"
  | "pleated-mosquito-mesh"
  | "crystal-folding-door"
  | "honeycomb-blinds"
  | "motorized-screen"
  | "cloth-drying-system-manual"
  | "cloth-drying-system-remote"
  | "pigeon-net"
  | "safety-net"
  | "sports-net"
  | "turf-net"
  | "building-green-safety-net";

export interface Product {
  id: string;
  slug: ProductSlug;
  name: string;
  category: string;
  shortDesc: string;
  description: string;
  benefits: string[];
  applications: string[];
  imageUrl: string | null;
  gallery: string[];
  isActive: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  productInterest: string[];
  message: string | null;
  source: string;
  status: "new" | "contacted" | "qualified" | "converted" | "closed";
  createdAt: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  customerType: string;
  address: BookingAddress;
  products: string[];
  approximateArea: string | null;
  installationTimeline: string;
  budgetRange: string | null;
  notes: string | null;
  visitDate: string;
  visitSlot: string;
  paymentMethod: "online" | "cash";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  bookingStatus: "pending" | "confirmed" | "completed" | "cancelled" | "rescheduled";
  amountPaise: number;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BookingAddress {
  fullAddress: string;
  building: string;
  flat: string;
  landmark: string;
  area: string;
  city: string;
  pinCode: string;
  mapsLink: string | null;
}

export interface ServiceArea {
  slug: string;
  name: string;
  description: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  location: string;
  rating: number;
  review: string;
  product: string | null;
  isPublished: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  author: string;
  category: string;
  isPublished: boolean;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  sortOrder: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}
