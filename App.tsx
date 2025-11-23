
import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Phone, MapPin, Facebook, Instagram, ChevronRight, Lock } from 'lucide-react';
import { ProductGrid } from './components/ProductGrid';
import { CoopRegistration } from './components/CoopRegistration';
import { AIChatbot } from './components/AIChatbot';
import { AdminDashboard } from './components/AdminDashboard';
import { OutletLocations } from './components/OutletLocations';
import { Product, CartItem, Order, Registrant, Outlet } from './types';
import { MOCK_PRODUCTS, MOCK_NEWS, MOCK_ORDERS, MOCK_REGISTRANTS, MOCK_OUTLETS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'catalog' | 'join' | 'locations' | 'admin'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Application State lifted up for Admin Management
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [registrants, setRegistrants] = useState<Registrant[]>(MOCK_REGISTRANTS);
  const [outlets, setOutlets] = useState<Outlet[]>(MOCK_OUTLETS);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    // In a real app, this would create an order in the database first
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      customerName: 'Pelanggan Website', // Placeholder
      date: new Date().toISOString().split('T')[0],
      total: cartTotal,
      status: 'pending',
      items: [...cart]
    };
    setOrders(prev => [newOrder, ...prev]);

    const message = `Halo UMKM Center Kaubun, saya ingin memesan:\n\n${cart.map(i => `- ${i.name} (${i.quantity}x) - Rp ${(i.price * i.quantity).toLocaleString('id-ID')}`).join('\n')}\n\nTotal: Rp ${cartTotal.toLocaleString('id-ID')}\n\nMohon konfirmasi ketersediaannya.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
    setCart([]);
    setIsCartOpen(false);
  };

  const handleRegister = (data: Omit<Registrant, 'id' | 'date' | 'status'>) => {
    const newRegistrant: Registrant = {
      ...data,
      id: `REG-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'new'
    };
    setRegistrants(prev => [newRegistrant, ...prev]);
  };

  // Admin Handlers
  const handleAddProduct = (product: Product) => setProducts(prev => [product, ...prev]);
  const handleUpdateProduct = (updated: Product) => setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  const handleDeleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));
  const handleUpdateOrderStatus = (id: string, status: Order['status']) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  const handleUpdateRegistrantStatus = (id: string, status: Registrant['status']) => setRegistrants(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  
  // Outlet Admin Handlers
  const handleAddOutlet = (outlet: Outlet) => setOutlets(prev => [outlet, ...prev]);
  const handleUpdateOutlet = (updated: Outlet) => setOutlets(prev => prev.map(o => o.id === updated.id ? updated : o));
  const handleDeleteOutlet = (id: string) => setOutlets(prev => prev.filter(o => o.id !== id));

  const NavLink = ({ to, label }: { to: 'home' | 'catalog' | 'join' | 'locations', label: string }) => (
    <button
      onClick={() => { setView(to); setIsMenuOpen(false); }}
      className={`text-sm font-medium transition-colors ${view === to ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'}`}
    >
      {label}
    </button>
  );

  if (view === 'admin') {
    return (
      <AdminDashboard 
        products={products}
        orders={orders}
        registrants={registrants}
        outlets={outlets}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateRegistrantStatus={handleUpdateRegistrantStatus}
        onAddOutlet={handleAddOutlet}
        onUpdateOutlet={handleUpdateOutlet}
        onDeleteOutlet={handleDeleteOutlet}
        onLogout={() => setView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg shadow-brand-200">
                K
              </div>
              <div className="leading-tight">
                <h1 className="font-bold text-gray-900 tracking-tight">UMKM Center</h1>
                <p className="text-xs text-gray-500 font-medium">Koperasi Kaubun</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink to="home" label="Beranda" />
              <NavLink to="catalog" label="Produk" />
              <NavLink to="locations" label="Lokasi" />
              <NavLink to="join" label="Gabung Koperasi" />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button 
                className="relative p-2 text-gray-600 hover:text-brand-600 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={24} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>
              <button 
                className="md:hidden p-2 text-gray-600"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              <NavLink to="home" label="Beranda" />
              <NavLink to="catalog" label="Produk Kami" />
              <NavLink to="locations" label="Lokasi Outlet" />
              <NavLink to="join" label="Gabung Koperasi" />
            </div>
          </div>
        )}
      </nav>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900">Keranjang Anda</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Keranjang Anda kosong.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); setView('catalog'); }}
                    className="mt-4 text-brand-600 font-medium hover:underline"
                  >
                    Mulai Belanja
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-100" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                      <p className="text-brand-600 text-sm font-medium">Rp {item.price.toLocaleString('id-ID')}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-gray-500">Jml: {item.quantity}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 self-start"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <div className="flex justify-between mb-4 text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>Rp {cartTotal.toLocaleString('id-ID')}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone size={18} />
                  Pesan via WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://picsum.photos/1920/1080?random=hero" 
                  alt="Pemandangan Kutai Timur" 
                  className="w-full h-full object-cover brightness-50"
                />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <div className="max-w-2xl animate-fade-in-up">
                  <span className="inline-block px-3 py-1 bg-brand-500/20 backdrop-blur-sm border border-brand-400/30 rounded-full text-brand-100 text-sm font-semibold mb-6">
                    Menghubungkan Kaubun, Sangkulirang, Kaliorang, & Bengalon
                  </span>
                  <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                    Cita Rasa Otentik <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-yellow-300">Kutai Timur</span>
                  </h1>
                  <p className="text-lg text-gray-100 mb-8 leading-relaxed max-w-lg">
                    Temukan koleksi produk lokal premium yang dikelola oleh Koperasi Bersama Kaubun. Memberdayakan lebih dari 30 UMKM.
                  </p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setView('catalog')}
                      className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-brand-900/20"
                    >
                      Belanja Sekarang
                    </button>
                    <button 
                      onClick={() => setView('join')}
                      className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-xl font-semibold transition-all"
                    >
                      Gabung Kami
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* News / Updates Section */}
            <section className="py-20 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Kabar Terbaru</h2>
                    <p className="text-gray-500">Berita dari Koperasi dan mitra kami</p>
                  </div>
                  <button className="hidden md:flex text-brand-600 font-medium items-center gap-1 hover:gap-2 transition-all">
                    Lihat Semua Berita <ChevronRight size={16} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {MOCK_NEWS.map(news => (
                    <div key={news.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer">
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={news.imageUrl} 
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-gray-800">
                          {news.date}
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                          {news.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                          {news.summary}
                        </p>
                        <span className="text-brand-600 text-sm font-semibold underline decoration-brand-200 underline-offset-4">Baca Selengkapnya</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Product Teaser */}
            <ProductGrid products={products} onAddToCart={addToCart} />
          </>
        )}

        {view === 'catalog' && (
          <div className="bg-gray-50 min-h-screen">
             <div className="bg-brand-900 text-white py-16 text-center">
                <h1 className="text-4xl font-serif font-bold">Katalog Kami</h1>
                <p className="text-brand-100 mt-2">Jelajahi produk terbaik dari 30+ mitra kami</p>
             </div>
             <ProductGrid products={products} onAddToCart={addToCart} />
          </div>
        )}

        {view === 'join' && <CoopRegistration onRegister={handleRegister} />}

        {view === 'locations' && <OutletLocations outlets={outlets} />}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-xl font-serif font-bold mb-4">UMKM Center</h3>
            <p className="text-sm leading-relaxed mb-6">
              Memberdayakan ekonomi lokal melalui manajemen koperasi bersama. Menghadirkan kualitas dari Kutai Timur untuk dunia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Area Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li>Kecamatan Kaubun</li>
              <li>Kecamatan Sangkulirang</li>
              <li>Kecamatan Kaliorang</li>
              <li>Kecamatan Bengalon</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Kategori</h4>
            <ul className="space-y-2 text-sm">
              <li>Suvenir & Kerajinan</li>
              <li>Hampers & Bingkisan</li>
              <li>Jajanan Tradisional</li>
              <li>Kue Basah & Kering</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="shrink-0 text-brand-500" size={18} />
                <span>Jl. Poros Kaubun, Kab. Kutai Timur, Kalimantan Timur 75615</span>
              </li>
              <li className="flex gap-3">
                <Phone className="shrink-0 text-brand-500" size={18} />
                <span>+62 812 3456 7890</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 flex justify-between items-center text-xs">
          <span>© {new Date().getFullYear()} Koperasi Bersama Kaubun. Hak Cipta Dilindungi.</span>
          <button onClick={() => setView('admin')} className="flex items-center gap-1 text-slate-600 hover:text-slate-400">
            <Lock size={12} /> Admin
          </button>
        </div>
      </footer>

      <AIChatbot />
    </div>
  );
};

export default App;
