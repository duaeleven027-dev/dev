import React, { useState } from 'react';
import { Product, Category } from '../types';
import { ShoppingCart, Plus, Filter } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="catalog">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Produk Unggulan Lokal</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Temukan produk otentik dari Kaubun, Sangkulirang, Kaliorang, dan Bengalon.
          Langsung dari UMKM mitra kami ke rumah Anda.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === 'All' 
              ? 'bg-brand-600 text-white shadow-md' 
              : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
          }`}
        >
          Semua Produk
        </button>
        {Object.values(Category).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-gray-100">
            <div className="relative h-64 overflow-hidden bg-gray-100">
              <img
                src={product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
                alt={product.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Image+Error';
                }}
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-brand-800 shadow-sm">
                {product.origin}
              </div>
            </div>
            
            <div className="p-6">
              <div className="text-xs text-brand-600 font-medium mb-2 uppercase tracking-wider">{product.category}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-lg font-bold text-gray-900">
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
                <button
                  onClick={() => onAddToCart(product)}
                  className="p-3 bg-brand-50 text-brand-700 rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center gap-2 font-medium text-sm"
                >
                  <Plus size={18} />
                  Tambah
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <Filter size={48} className="mx-auto mb-4 opacity-20" />
          <p>Tidak ada produk ditemukan dalam kategori ini.</p>
        </div>
      )}
    </section>
  );
};