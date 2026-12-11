export interface BackendProduct {
  id: number;
  name: string;
  category: string;
  emoji?: string;
  imageUrl?: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewsCount: number;
  badge?: string;
  sellerName: string;
  location: string;
  description: string;
  isPublished?: boolean;
  status?: 'published' | 'draft' | 'pending';
  contactPhone?: string;
  submissionDate?: string;
}

export interface BackendOrderItem {
  product: BackendProduct;
  quantity: number;
}

export interface BackendOrder {
  id: string;
  items: BackendOrderItem[];
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  subtotalPrice: number;
  discount: number;
  shippingFee: number;
  finalPrice: number;
  status: 'PENDING' | 'SUCCESS';
  createdAt: string;
}
