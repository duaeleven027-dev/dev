
import { Category, Product, NewsItem, Order, Registrant, Outlet } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Amplang Kuku Macan Kaubun',
    price: 35000,
    category: Category.Snacks,
    imageUrl: 'https://picsum.photos/400/300?random=1',
    description: 'Kerupuk ikan renyah yang terbuat dari ikan tenggiri asli, khas Kaubun.',
    origin: 'Kaubun',
    stock: 50
  },
  {
    id: '2',
    name: 'Gula Gait Sangkulirang',
    price: 15000,
    category: Category.Traditional,
    imageUrl: 'https://picsum.photos/400/300?random=2',
    description: 'Camilan gula karamel tradisional, teman sempurna untuk minum kopi.',
    origin: 'Sangkulirang',
    stock: 100
  },
  {
    id: '3',
    name: 'Hampers Rotan Premium',
    price: 250000,
    category: Category.Hampers,
    imageUrl: 'https://picsum.photos/400/300?random=3',
    description: 'Keranjang rotan anyaman tangan berisi aneka camilan lokal.',
    origin: 'Kaliorang',
    stock: 10
  },
  {
    id: '4',
    name: 'Kain Batik Kutai',
    price: 150000,
    category: Category.Souvenirs,
    imageUrl: 'https://picsum.photos/400/300?random=4',
    description: 'Kain Batik tulis indah dengan motif khas Kutai Timur.',
    origin: 'Bengalon',
    stock: 25
  },
  {
    id: '5',
    name: 'Keripik Pisang Kaubun',
    price: 12000,
    category: Category.Snacks,
    imageUrl: 'https://picsum.photos/400/300?random=5',
    description: 'Keripik pisang manis dan gurih dari pisang lokal Kaubun.',
    origin: 'Kaubun',
    stock: 200
  },
  {
    id: '6',
    name: 'Lapis Legit',
    price: 85000,
    category: Category.WetCakes,
    imageUrl: 'https://picsum.photos/400/300?random=6',
    description: 'Kue lapis rempah yang kaya rasa menggunakan resep keluarga tradisional.',
    origin: 'Sangkulirang',
    stock: 5
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Pembukaan Outlet Mitra Baru di Bengalon',
    date: '15 Okt 2023',
    summary: 'Kami memperluas jangkauan! Titik koleksi baru telah dibuka di Bengalon untuk melayani Anda lebih baik.',
    imageUrl: 'https://picsum.photos/600/400?random=10'
  },
  {
    id: '2',
    title: 'Pelatihan Koperasi: Pemasaran Digital untuk UMKM',
    date: '02 Nov 2023',
    summary: 'Lebih dari 50 pengusaha lokal berkumpul di Kaubun untuk belajar strategi pemasaran media sosial.',
    imageUrl: 'https://picsum.photos/600/400?random=11'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Budi Santoso',
    date: '2023-11-01',
    total: 150000,
    status: 'completed',
    items: []
  },
  {
    id: 'ORD-002',
    customerName: 'Siti Aminah',
    date: '2023-11-05',
    total: 35000,
    status: 'pending',
    items: []
  }
];

export const MOCK_REGISTRANTS: Registrant[] = [
  {
    id: 'REG-001',
    firstName: 'Ahmad',
    lastName: 'Rizal',
    businessName: 'Keripik Singkong Juara',
    phone: '08123456789',
    productType: 'Kuliner',
    date: '2023-10-20',
    status: 'reviewed'
  },
  {
    id: 'REG-002',
    firstName: 'Dewi',
    lastName: 'Lestari',
    businessName: 'Tenun Ikat Sangkulirang',
    phone: '08129876543',
    productType: 'Fashion & Tekstil',
    date: '2023-11-02',
    status: 'new'
  }
];

export const MOCK_OUTLETS: Outlet[] = [
  {
    id: '1',
    name: 'Sentra UMKM Kaubun Utama',
    district: 'Kaubun',
    address: 'Jl. Poros Kaubun No. 45, Desa Bumi Etam',
    phone: '081234567001',
    hours: '08:00 - 17:00 WITA',
    imageUrl: 'https://picsum.photos/400/300?random=20',
    mapUrl: 'https://maps.google.com'
  },
  {
    id: '2',
    name: 'Rumah Oleh-Oleh Sangkulirang',
    district: 'Sangkulirang',
    address: 'Jl. Dermaga Benua Baru, Sangkulirang',
    phone: '081234567002',
    hours: '09:00 - 20:00 WITA',
    imageUrl: 'https://picsum.photos/400/300?random=21',
    mapUrl: 'https://maps.google.com'
  },
  {
    id: '3',
    name: 'Galeri Kerajinan Kaliorang',
    district: 'Kaliorang',
    address: 'Jl. Poros Kaliorang, Desa Bukit Harapan',
    phone: '081234567003',
    hours: '08:00 - 16:00 WITA',
    imageUrl: 'https://picsum.photos/400/300?random=22',
    mapUrl: 'https://maps.google.com'
  },
  {
    id: '4',
    name: 'Pusat Jajanan Bengalon',
    district: 'Bengalon',
    address: 'Jl. Mulawarman, Sepaso, Bengalon',
    phone: '081234567004',
    hours: '10:00 - 22:00 WITA',
    imageUrl: 'https://picsum.photos/400/300?random=23',
    mapUrl: 'https://maps.google.com'
  }
];

export const LOCATIONS = ['Kaubun', 'Sangkulirang', 'Kaliorang', 'Bengalon'];
