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