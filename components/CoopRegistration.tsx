import React, { useState } from 'react';
import { UserPlus, CheckCircle } from 'lucide-react';
import { Registrant } from '../types';

interface CoopRegistrationProps {
  onRegister: (data: Omit<Registrant, 'id' | 'date' | 'status'>) => void;
}

export const CoopRegistration: React.FC<CoopRegistrationProps> = ({ onRegister }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    phone: '',
    productType: 'Kuliner (Camilan/Kue)'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="bg-brand-50 rounded-2xl p-12 text-center max-w-2xl mx-auto my-12 animate-fade-in-up">
        <CheckCircle size={64} className="text-brand-500 mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-brand-900 mb-2">Pendaftaran Terkirim!</h3>
        <p className="text-brand-700">
          Terima kasih atas minat Anda untuk bergabung dengan Koperasi Bersama Kaubun.
          Tim kami akan meninjau aplikasi Anda dan menghubungi Anda melalui WhatsApp dalam 2-3 hari kerja.
        </p>
        <button 
          onClick={() => { setSubmitted(false); setFormData({...formData, firstName: ''}); }}
          className="mt-8 text-brand-600 font-medium hover:underline"
        >
          Kirim pendaftaran lain
        </button>
      </div>
    );
  }

  return (
    <section id="join" className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <UserPlus size={16} />
              Gabung Koperasi
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              Kembangkan Usaha Anda bersama UMKM Center Kaubun
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Jadilah bagian dari ekosistem yang berkembang di Kutai Timur. Kami mendukung lebih dari 30 outlet mitra dengan pemasaran, distribusi, dan pelatihan.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Akses ke distribusi pasar yang lebih luas',
                'Pelatihan rutin untuk anggota',
                'Dukungan pemasaran digital',
                'Jaringan komunitas wirausaha'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Formulir Keanggotaan</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Depan</label>
                  <input name="firstName" required type="text" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Belakang</label>
                  <input name="lastName" required type="text" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Usaha</label>
                <input name="businessName" required type="text" value={formData.businessName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp</label>
                <input name="phone" required type="tel" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Produk</label>
                <select name="productType" value={formData.productType} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none">
                  <option>Kuliner (Camilan/Kue)</option>
                  <option>Kerajinan & Suvenir</option>
                  <option>Fashion & Tekstil</option>
                  <option>Pertanian</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200">
                Kirim Pendaftaran
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};