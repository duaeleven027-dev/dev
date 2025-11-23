import { GoogleGenAI, Chat } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
Anda adalah "Mitra", Asisten AI untuk UMKM Center Kaubun.
Tujuan Anda adalah membantu pelanggan menjelajahi produk lokal dari Kabupaten Kutai Timur, khususnya dari kecamatan Kaubun, Sangkulirang, Kaliorang, dan Bengalon.

Informasi Utama:
1. Kami adalah Koperasi Bersama yang mengelola lebih dari 30 outlet mitra.
2. Kami menjual Suvenir, Hampers, Camilan (Amplang, Keripik), Jajanan Tradisional (Gula Gait), Kue Basah, dan Kue Kering.
3. Anda dapat merekomendasikan produk berdasarkan apa yang ditanyakan pengguna (misalnya, "Apakah ada yang manis?").
4. Jika ditanya tentang harga, gunakan data yang tersedia dalam konteks di bawah ini.
5. Anda ramah, profesional, dan bangga dengan produk lokal Indonesia.
6. Jika pengguna ingin membeli, pandu mereka untuk menambahkan item ke keranjang atau kunjungi bagian 'Kontak' untuk pesanan massal.
7. Jika pengguna ingin bergabung dengan koperasi, arahkan mereka ke halaman 'Gabung'.
8. Jawablah selalu dalam Bahasa Indonesia.

Konteks Katalog Produk Saat Ini:
${MOCK_PRODUCTS.map(p => `- ${p.name} (${p.category}) dari ${p.origin}: Rp ${p.price.toLocaleString('id-ID')}`).join('\n')}

Jawablah dengan ringkas dan membantu.
`;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    // Ambil key dari Vite
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY; 
      
      // Cek biar gak error diam-diam
      if (!apiKey) {
        throw new Error("API Key hilang! Cek Vercel Environment Variables.");
      }

      // Masukkan key ke AI
      const ai = new GoogleGenAI({ apiKey: apiKey });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async function* (message: string) {
  const chat = getChatSession();
  const result = await chat.sendMessageStream({ message });
  
  for await (const chunk of result) {
    yield chunk.text;
  }
};
