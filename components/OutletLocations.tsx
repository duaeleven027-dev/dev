
import React, { useState } from 'react';
import { Outlet } from '../types';
import { MapPin, Clock, Phone, Navigation, Store } from 'lucide-react';
import { LOCATIONS } from '../constants';

interface OutletLocationsProps {
  outlets: Outlet[];
}

export const OutletLocations: React.FC<OutletLocationsProps> = ({ outlets }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');

  const filteredOutlets = selectedDistrict === 'All'
    ? outlets
    : outlets.filter(o => o.district === selectedDistrict);

  // Helper untuk membuat link embed map sederhana berdasarkan nama/alamat
  const getMapEmbedUrl = (query: string) => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(query + ' Kutai Timur')}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-white min-h-screen">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Lokasi Gerai & Outlet</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Kunjungi mitra resmi kami di seluruh Kutai Timur. Temukan produk lokal terdekat dari lokasi Anda.
        </p>
      </div>

      {/* Filter Kecamatan */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setSelectedDistrict('All')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            selectedDistrict === 'All' 
              ? 'bg-brand-600 text-white shadow-md' 
              : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
          }`}
        >
          Semua Lokasi
        </button>
        {LOCATIONS.map((loc) => (
          <button
            key={loc}
            onClick={() => setSelectedDistrict(loc)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              selectedDistrict === loc
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
            }`}
          >
            {loc}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Daftar Outlet */}
        <div className="space-y-6 h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredOutlets.map((outlet) => (
            <div key={outlet.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 h-48 md:h-auto shrink-0 relative rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src={outlet.imageUrl} 
                  alt={outlet.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=Outlet+Image';
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <span className="text-white text-xs font-bold flex items-center gap-1">
                        <Store size={12}/> {outlet.district}
                    </span>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{outlet.name}</h3>
                
                <div className="space-y-3 text-sm text-gray-600 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-brand-500 shrink-0 mt-0.5" size={18} />
                    <span>{outlet.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="text-brand-500 shrink-0" size={18} />
                    <span>{outlet.hours}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-brand-500 shrink-0" size={18} />
                    <span>{outlet.phone}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                   <a 
                    href={`https://wa.me/${outlet.phone.replace(/^0/, '62')}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 bg-green-50 text-green-700 py-2 rounded-lg font-medium text-center text-sm hover:bg-green-100 transition-colors"
                   >
                     Hubungi
                   </a>
                   <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.name + ' ' + outlet.address)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 bg-brand-600 text-white py-2 rounded-lg font-medium text-center text-sm hover:bg-brand-700 transition-colors flex items-center justify-center gap-2"
                   >
                     <Navigation size={14} /> Petunjuk Arah
                   </a>
                </div>
              </div>
            </div>
          ))}
          {filteredOutlets.length === 0 && (
             <div className="text-center py-10 text-gray-500">
                Tidak ada outlet ditemukan di area ini.
             </div>
          )}
        </div>

        {/* Peta Statis / Embed */}
        <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-inner h-[400px] lg:h-[600px] sticky top-24 border border-gray-200">
           {/* Menggunakan Google Maps Embed Iframe */}
           <iframe 
             width="100%" 
             height="100%" 
             frameBorder="0" 
             scrolling="no" 
             marginHeight={0} 
             marginWidth={0} 
             src={getMapEmbedUrl(selectedDistrict === 'All' ? 'Kaubun Kutai Timur' : selectedDistrict)}
             title="Peta Lokasi"
             className="w-full h-full grayscale-[20%] hover:grayscale-0 transition-all duration-500"
           ></iframe>
           <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg max-w-xs text-xs text-gray-600">
             <p className="font-bold text-gray-900 mb-1">Peta Area Layanan</p>
             <p>Menampilkan area {selectedDistrict === 'All' ? 'seluruh kecamatan mitra' : `Kecamatan ${selectedDistrict}`}.</p>
           </div>
        </div>
      </div>
    </section>
  );
};
