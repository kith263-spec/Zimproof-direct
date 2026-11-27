export type Category = 'All' | 'Solar & Power' | 'Building Materials' | 'Farming & Agro' | 'Borehole & Water' | 'Medical / School Fees';

export interface ProductItem {
  id: string;
  name: string;
  category: Category;
  priceUSD: number;
  unit: string;
  town: string;
  supplier: string;
  inStock: boolean;
  verifiedDate: string;
  image: string;
  description: string;
  tillNumber?: string;
  specs: string[];
}

export interface BuyerRequest {
  id: string;
  category: Category;
  itemDescription: string;
  quantity: string;
  town: string;
  buyerType: 'Diaspora (UK)' | 'Diaspora (SA)' | 'Diaspora (USA)' | 'Diaspora (Aus/Other)' | 'Local Zimbabwe';
  whatsapp: string;
  createdAt: string;
  status: 'Pending 3 Quotes' | 'Quotes Sent' | 'Direct Paid' | 'Delivered & Verified';
}

export interface PartnerApplication {
  id: string;
  shopName: string;
  town: string;
  category: Category;
  ownerName: string;
  whatsapp: string;
  agreedCommission: boolean;
  submittedAt: string;
}

export interface VerificationStory {
  id: string;
  buyerName: string;
  location: string;
  item: string;
  destinationTown: string;
  date: string;
  quoteTimeHours: number;
  photoUrl: string;
  testimonial: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
