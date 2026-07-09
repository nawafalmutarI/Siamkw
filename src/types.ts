export interface Product {
  id: string;
  name: string;
  nameAr: string;
  price: number; // in KWD
  category: 'fragrance' | 'oud_bakhoor' | 'apparel' | 'accessories';
  categoryAr: string;
  image: string;
  images: string[];
  description: string;
  descriptionAr: string;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  volumeOrSize?: string[]; // e.g., ["50ml", "100ml"] or ["S", "M", "L"]
  notes?: {
    top: string;
    middle: string;
    base: string;
  };
  notesAr?: {
    top: string;
    middle: string;
    base: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption: string; // Volume or Size
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  area: string; // e.g., Salmiya, Jabriya
  block: string;
  street: string;
  avenue?: string;
  houseNumber: string;
  additionalDetails?: string;
}

export type Language = 'ar' | 'en';
export type PaymentStep = 'idle' | 'sheet' | 'authenticating' | 'processing' | 'success';
