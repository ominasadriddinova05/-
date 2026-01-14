
export type Language = 'ru' | 'uz';

export interface Attribute {
  key: string;
  label: { ru: string; uz: string };
  value: string;
  isPrimary: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  date: string;
  isVerified: boolean;
  pros: string;
  cons: string;
  comment: string;
  photos?: string[];
  type: 'product' | 'seller';
  targetId: string;
  sellerResponse?: {
    text: string;
    date: string;
  };
}

export interface Seller {
  id: string;
  name: string;
  logo: string;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  joinedDate: string;
  deliveryTime: { ru: string; uz: string };
  location: { ru: string; uz: string };
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatThread {
  sellerId: string;
  messages: Message[];
}

export interface Address {
  id: string;
  label: string;
  fullAddress: string;
  isDefault: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  avatar: string;
  addresses: Address[];
}

export interface ProductOffer {
  sellerId: string;
  priceRetail: number;
  priceWholesale: number;
  stock: number;
  wholesaleMinQty: number;
}

export interface Product {
  id: string;
  slug: string;
  name: { ru: string; uz: string };
  category: string;
  description: { ru: string; uz: string };
  image: string;
  attributes: Attribute[];
  isFavorite?: boolean;
  priceRetail: number;
  priceWholesale: number;
  wholesaleMinQty: number;
  sellerId: string;
  rating: number;
  totalReviews: number;
  soldLastMonth: number;
  stock: number;
  otherOffers?: ProductOffer[];
}

export interface CartItem extends Product {
  quantity: number;
  isWholesale: boolean;
  selectedSellerId: string;
}

export interface SchemaTable {
  name: string;
  description: string;
  columns: {
    name: string;
    type: string;
    key?: 'PK' | 'FK';
    description: string;
  }[];
}
