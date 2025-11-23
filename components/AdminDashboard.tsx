
import React, { useState } from 'react';
import { Product, Order, Registrant, Category, Outlet } from '../types';
import { BarChart3, Package, Users, ShoppingCart, Plus, Edit2, Trash2, Check, X, LogOut, Save, MapPin, Store } from 'lucide-react';
import { LOCATIONS } from '../constants';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  registrants: Registrant[];
  outlets: Outlet[]; // New prop
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  onUpdateRegistrantStatus: (id: string, status: Registrant['status']) => void;
  onAddOutlet: (outlet: Outlet) => void; // New handler
  onUpdateOutlet: (outlet: Outlet) => void; // New handler
  onDeleteOutlet: (id: string) => void; // New handler
  onLogout: () => void;
}

type Tab = 'stats' | 'products' | 'orders' | 'registrants' | 'outlets';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  registrants,
  outlets,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onUpdateRegistrantStatus,
  onAddOutlet,
  onUpdateOutlet,
  onDeleteOutlet,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('stats');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Product Form State
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  // Outlet Form State
  const [isEditingOutlet, setIsEditingOutlet] = useState(false);
  const [currentOutlet, setCurrentOutlet] = useState<Partial<Outlet>>({});

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Password salah!');
    }
  };

  // Product Handlers
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentProduct.id && isEditingProduct) {
      onUpdateProduct(currentProduct as Product);
    } else {
      const newProduct: Product = {
        ...currentProduct,
        id: Date.now().toString(),
        stock: currentProduct.stock || 0,
        price: currentProduct.price || 0,
      } as Product;
      onAddProduct(newProduct);
    }
    setCurrentProduct({});
    setIsEditingProduct(false);
  };

  const handleEditProductClick = (product: Product) => {
    setCurrentProduct(product);
    setIsEditingProduct(true);
  };

  // Outlet Handlers
  const handleSaveOutlet = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentOutlet.id && isEditingOutlet) {
      onUpdateOutlet(currentOutlet as Outlet);
    } else {
      const newOutlet: Outlet = {
        ...currentOutlet,
        id: Date.now().toString(),
        // Defaults if missing
        mapUrl: currentOutlet.mapUrl || 'https://maps.google.com'
      } as Outlet;
      onAddOutlet(newOutlet);
    }
    setCurrentOutlet({});
    setIsEditingOutlet(false);
  };

  const handleEditOutletClick = (outlet: Outlet) => {
    setCurrentOutlet(outlet);
    setIsEditingOutlet(true);
  };


  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-gray-500">UMKM Center Kaubun</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                placeholder="Masukkan password admin"
              />
            </div>
            <button type="submit" className="w-full bg-brand-600 text-white py-2 rounded-lg font-bold hover:bg-brand-700">
              Masuk
            </button>
            <button 
              type="button" 
              onClick={onLogout}
              className="w-full text-gray-500 text-sm hover:text-gray-700"
            >
              Kembali ke Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const newRegistrants = registrants.filter(r => r.status === 'new').length;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-serif font-bold mb-2">K</div>
          <h2 className="font-bold text-gray-900">Admin Panel</h2>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button onClick={() => setActiveTab('stats')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'stats' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            <BarChart3 size={20} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'products' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            <Package size={20} /> Produk
          </button>
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'orders' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            <ShoppingCart size={20} /> Pesanan
            {pendingOrders > 0 && <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingOrders}</span>}
          </button>
          <button onClick={() => setActiveTab('registrants')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'registrants' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            <Users size={20} /> Pendaftar
            {newRegistrants > 0 && <span className="ml-auto bg-brand-500 text-white text-xs px-2 py-0.5 rounded-full">{newRegistrants}</span>}
          </button>
          <button onClick={() => setActiveTab('outlets')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'outlets' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'}`}>
            <Store size={20} /> Outlet / Lokasi
          </button>
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium">
            <LogOut size={20} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="md:hidden mb-6 flex justify-between items-center">
           <h2 className="font-bold text-gray-900 text-xl">Admin Panel</h2>
           <button onClick={onLogout} className="p-2 bg-gray-200 rounded-full"><LogOut size={16}/></button>
        </div>

        {/* Stats View */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Ringkasan</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-500 text-sm mb-1">Total Pendapatan</div>
                <div className="text-3xl font-bold text-brand-600">Rp {totalRevenue.toLocaleString('id-ID')}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-500 text-sm mb-1">Total Produk</div>
                <div className="text-3xl font-bold text-gray-900">{products.length}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-500 text-sm mb-1">Total Pesanan</div>
                <div className="text-3xl font-bold text-gray-900">{orders.length}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-500 text-sm mb-1">Total Outlet</div>
                <div className="text-3xl font-bold text-brand-600">{outlets.length}</div>
              </div>
            </div>
          </div>
        )}

        {/* Products View */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Manajemen Produk</h1>
              <button 
                onClick={() => { setCurrentProduct({}); setIsEditingProduct(true); }}
                className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700"
              >
                <Plus size={18} /> Tambah Produk
              </button>
            </div>

            {isEditingProduct && (
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-6 animate-fade-in-up">
                <h3 className="font-bold mb-4">{currentProduct.id ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
                <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium mb-1">Nama Produk</label>
                    <input required type="text" className="w-full border p-2 rounded-lg" value={currentProduct.name || ''} onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium mb-1">Kategori</label>
                    <select className="w-full border p-2 rounded-lg" value={currentProduct.category || ''} onChange={e => setCurrentProduct({...currentProduct, category: e.target.value as Category})}>
                       <option value="">Pilih Kategori</option>
                       {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Harga (Rp)</label>
                    <input required type="number" className="w-full border p-2 rounded-lg" value={currentProduct.price || ''} onChange={e => setCurrentProduct({...currentProduct, price: parseInt(e.target.value)})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stok</label>
                    <input required type="number" className="w-full border p-2 rounded-lg" value={currentProduct.stock || ''} onChange={e => setCurrentProduct({...currentProduct, stock: parseInt(e.target.value)})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Asal (Kecamatan)</label>
                    <select className="w-full border p-2 rounded-lg" value={currentProduct.origin || ''} onChange={e => setCurrentProduct({...currentProduct, origin: e.target.value})}>
                       <option value="">Pilih Asal</option>
                       {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">URL Gambar</label>
                    <input type="text" className="w-full border p-2 rounded-lg" value={currentProduct.imageUrl || ''} onChange={e => setCurrentProduct({...currentProduct, imageUrl: e.target.value})} placeholder="https://..." />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1">Deskripsi</label>
                    <textarea className="w-full border p-2 rounded-lg" rows={3} value={currentProduct.description || ''} onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} />
                  </div>
                  <div className="col-span-2 flex justify-end gap-2 mt-2">
                    <button type="button" onClick={() => setIsEditingProduct(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                    <button type="submit" className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
                      <Save size={18} /> Simpan
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="p-4">Produk</th>
                    <th className="p-4">Kategori</th>
                    <th className="p-4">Harga</th>
                    <th className="p-4">Stok</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.origin}</div>
                      </td>
                      <td className="p-4 text-sm text-gray-600">{product.category}</td>
                      <td className="p-4 text-sm font-medium">Rp {product.price.toLocaleString('id-ID')}</td>
                      <td className="p-4 text-sm">{product.stock}</td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        <button onClick={() => handleEditProductClick(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={16}/></button>
                        <button onClick={() => onDeleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders View */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Daftar Pesanan</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="p-4">ID Pesanan</th>
                    <th className="p-4">Pelanggan</th>
                    <th className="p-4">Tanggal</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="p-4 text-sm font-mono text-gray-500">{order.id}</td>
                      <td className="p-4 text-sm font-medium">{order.customerName}</td>
                      <td className="p-4 text-sm text-gray-500">{order.date}</td>
                      <td className="p-4 text-sm font-bold">Rp {order.total.toLocaleString('id-ID')}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' : 
                          order.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status === 'completed' ? 'Selesai' : order.status === 'pending' ? 'Menunggu' : 'Batal'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {order.status === 'pending' && (
                          <button 
                            onClick={() => onUpdateOrderStatus(order.id, 'completed')}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg text-xs font-bold border border-green-200"
                          >
                            Tandai Selesai
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Registrants View */}
        {activeTab === 'registrants' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Pendaftar Koperasi</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="p-4">Nama</th>
                    <th className="p-4">Nama Usaha</th>
                    <th className="p-4">Jenis Produk</th>
                    <th className="p-4">Kontak</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {registrants.map(reg => (
                    <tr key={reg.id} className="hover:bg-gray-50">
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{reg.firstName} {reg.lastName}</div>
                        <div className="text-xs text-gray-500">{reg.date}</div>
                      </td>
                      <td className="p-4 text-sm">{reg.businessName}</td>
                      <td className="p-4 text-sm text-gray-600">{reg.productType}</td>
                      <td className="p-4 text-sm font-mono">{reg.phone}</td>
                      <td className="p-4">
                        {reg.status === 'new' ? (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Baru</span>
                        ) : (
                          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">Ditinjau</span>
                        )}
                      </td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        {reg.status === 'new' && (
                          <button 
                            onClick={() => onUpdateRegistrantStatus(reg.id, 'reviewed')}
                            className="p-2 bg-brand-50 text-brand-700 hover:bg-brand-100 rounded-lg text-xs"
                          >
                            Tandai Sudah Dihubungi
                          </button>
                        )}
                        <a href={`https://wa.me/${reg.phone.replace(/^0/, '62')}`} target="_blank" rel="noreferrer" className="p-2 text-green-600 hover:bg-green-50 rounded-lg border border-green-200 text-xs">
                          Chat WA
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Outlets View */}
        {activeTab === 'outlets' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Manajemen Outlet</h1>
              <button 
                onClick={() => { setCurrentOutlet({}); setIsEditingOutlet(true); }}
                className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700"
              >
                <Plus size={18} /> Tambah Outlet
              </button>
            </div>

            {isEditingOutlet && (
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-6 animate-fade-in-up">
                <h3 className="font-bold mb-4">{currentOutlet.id ? 'Edit Outlet' : 'Tambah Outlet Baru'}</h3>
                <form onSubmit={handleSaveOutlet} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium mb-1">Nama Outlet</label>
                    <input required type="text" className="w-full border p-2 rounded-lg" value={currentOutlet.name || ''} onChange={e => setCurrentOutlet({...currentOutlet, name: e.target.value})} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium mb-1">Kecamatan</label>
                    <select required className="w-full border p-2 rounded-lg" value={currentOutlet.district || ''} onChange={e => setCurrentOutlet({...currentOutlet, district: e.target.value})}>
                       <option value="">Pilih Kecamatan</option>
                       {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Nomor Telepon/WA</label>
                    <input required type="text" className="w-full border p-2 rounded-lg" value={currentOutlet.phone || ''} onChange={e => setCurrentOutlet({...currentOutlet, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Jam Operasional</label>
                    <input required type="text" className="w-full border p-2 rounded-lg" value={currentOutlet.hours || ''} onChange={e => setCurrentOutlet({...currentOutlet, hours: e.target.value})} placeholder="Contoh: 08:00 - 17:00" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1">Alamat Lengkap</label>
                    <textarea required className="w-full border p-2 rounded-lg" rows={2} value={currentOutlet.address || ''} onChange={e => setCurrentOutlet({...currentOutlet, address: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1">URL Foto Outlet</label>
                    <input type="text" className="w-full border p-2 rounded-lg" value={currentOutlet.imageUrl || ''} onChange={e => setCurrentOutlet({...currentOutlet, imageUrl: e.target.value})} placeholder="https://..." />
                  </div>
                  
                  <div className="col-span-2 flex justify-end gap-2 mt-2">
                    <button type="button" onClick={() => setIsEditingOutlet(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Batal</button>
                    <button type="submit" className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
                      <Save size={18} /> Simpan
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {outlets.map(outlet => (
                 <div key={outlet.id} className="bg-white border border-gray-100 rounded-xl p-4 flex gap-4 shadow-sm">
                    <img src={outlet.imageUrl} alt={outlet.name} className="w-24 h-24 object-cover rounded-lg bg-gray-100" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{outlet.name}</h4>
                      <span className="text-xs bg-brand-100 text-brand-800 px-2 py-0.5 rounded-full">{outlet.district}</span>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{outlet.address}</p>
                      <div className="flex gap-2 mt-2">
                         <button onClick={() => handleEditOutletClick(outlet)} className="text-xs flex items-center gap-1 text-blue-600 hover:underline"><Edit2 size={12}/> Edit</button>
                         <button onClick={() => onDeleteOutlet(outlet.id)} className="text-xs flex items-center gap-1 text-red-600 hover:underline"><Trash2 size={12}/> Hapus</button>
                      </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
