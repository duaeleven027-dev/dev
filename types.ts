
export enum Category {
  Snacks = 'Camilan & Kue Kering',
  WetCakes = 'Kue Basah',
  Souvenirs = 'Suvenir & Kerajinan',
  Hampers = 'Hampers',
  Traditional = 'Jajanan Tradisional'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  imageUrl: string;
  description: string;
  origin: string; // e.g., Kaubun, Sangkulirang
  stock: number;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type OrderStatus = 'pending' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  customerName: string; // Simplified for WhatsApp orders usually, but used for internal tracking
  date: string;
  total: number;
  status: OrderStatus;
  items: CartItem[];
}

export interface Registrant {
  id: string;
  firstName: string;
  lastName: string;
  businessName: string;
  phone: string;
  productType: string;
  date: string;
  status: 'new' | 'reviewed';
}

export interface Outlet {
  id: string;
  name: string;
  district: string; // Kaubun, Sangkulirang, dll
  address: string;
  phone: string;
  hours: string;
  imageUrl: string;
  mapUrl: string; // Link ke Google Maps
}
