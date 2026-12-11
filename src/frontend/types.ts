export interface Product {
  id: number;
  name: string;
  category: string;
  emoji?: string;
  imageUrl?: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewsCount: number;
  badge?: 'new' | 'sale' | 'hot' | string;
  sellerName: string;
  location: string;
  description: string;
  isPublished?: boolean; // Controls visibility on the public frontend store
  status?: 'published' | 'draft' | 'pending'; // Detailed curation status
  contactPhone?: string;
  submissionDate?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface OrganizationProfile {
  name: string;
  tagline: string;
  description: string;
  mainGoal?: string;
  whyLikm?: string;
  foundedDate?: string;
  foundedYear: number;
  founders: string[];
  naungan?: string;
  sifat?: string;
  address?: string;
  email?: string;
  phone?: string;
  website?: string;
  socials?: string;
  vision: string;
  missions: string[];
  keyCounters: { label: string; value: string; icon?: string }[];
  team: { name: string; role: string; avatar?: string; description: string }[];
}

export interface StartupShowcase {
  id: string;
  name: string;
  owner: string;
  category: string;
  description: string;
  imageUrl: string;
  badge?: string;
}

export interface LikmProgram {
  id: number;
  title: string;
  category: string;
  badge: string;
  icon?: string;
  description: string;
}

export interface PastEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  emoji?: string;
  attendeesCount: number;
  impactGoal: string;
  galleryEmojis?: string[];
  imageUrl?: string;
  galleryUrls?: string[];
}

export interface Feedback {
  id: string;
  name: string;
  category: 'saran' | 'program' | 'produk' | 'lainnya';
  message: string;
  rating?: number;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  description: string;
}
