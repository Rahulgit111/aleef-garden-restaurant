export type MenuCategory =
  | 'All'
  | 'Biryani'
  | 'Starters'
  | 'Arabian Special'
  | 'Tandoori & Grill'
  | 'Chinese'
  | 'South Indian'
  | 'Main Course'
  | 'Fried Rice & Noodles'
  | 'Beverages'
  | 'Desserts';

export type DietaryTag = 'Spicy' | "Chef's Choice" | 'Gluten-Free';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  price: number;
  isVeg: boolean;
  isSoldOut: boolean;
  imageUrl: string;
  isBestseller?: boolean;
  dietaryTags?: DietaryTag[];
}

export interface TodaysSpecial {
  id: string;
  dishName: string;
  description: string;
  price: number;
  isVeg: boolean;
  isAvailable: boolean;
  isPublished: boolean;
  imageUrl: string;
  tagline?: string;
}

export type EventType =
  | 'Birthday Celebrations'
  | 'Office Dinners'
  | 'Anniversary Celebrations'
  | 'Family Get-Togethers'
  | 'Private Parties'
  | 'Special Group Events';

export type EnquiryStatus = 'Pending' | 'Contacted' | 'Confirmed' | 'Cancelled';

export interface CelebrationEnquiry {
  id: string;
  customerName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email?: string;
  eventType: EventType;
  eventDate: string;
  preferredTime: string;
  guestCount: number;
  specialRequirements?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Restaurant Exterior'
  | 'Garden Dining'
  | 'Rooftop Area'
  | 'Food'
  | 'Celebrations'
  | 'Ambience';

export interface GalleryImage {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageUrl: string;
  description?: string;
}

export interface RestaurantSettings {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  landmark: string;
  cityStatePin: string;
  openingHours: string;
  instagramUrl: string;
  googleMapsUrl: string;
  aboutStory: string;
  establishedYear: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface CustomerOrder {
  id: string;
  createdAt: string;
  orderType: 'Pickup' | 'Delivery';
  customerName: string;
  contactNumber: string;
  deliveryAddress?: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  totalItems: number;
}
