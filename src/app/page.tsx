'use client';

import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Tractor, Package, Wrench, Users, ChevronRight } from 'lucide-react';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-green-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="PT CLOSE HOUSE WEST SUMATERA" className="h-10 w-auto mr-3" />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold">PT CLOSE HOUSE WEST SUMATERA</h1>
                <p className="text-xs text-green-200">Perdagangan Besar Mesin Pertanian</p>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-green-200 transition-colors">Beranda</a>
              <a href="#about" className="hover:text-green-200 transition-colors">Tentang Kami</a>
              <a href="#products" className="hover:text-green-200 transition-colors">Produk</a>
              <a href="#contact" className="hover:text-green-200 transition-colors">Kontak</a>
              <a href="/privacy" className="hover:text-green-200 transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-green-200 transition-colors">Terms</a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-green-900">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 hover:bg-green-700 rounded">Beranda</a>
              <a href="#about" className="block px-3 py-2 hover:bg-green-700 rounded">Tentang Kami</a>
              <a href="#products" className="block px-3 py-2 hover:bg-green-700 rounded">Produk</a>
              <a href="#contact" className="block px-3 py-2 hover:bg-green-700 rounded">Kontak</a>
              <a href="/privacy" className="block px-3 py-2 hover:bg-green-700 rounded">Privacy</a>
              <a href="/terms" className="block px-3 py-2 hover:bg-green-700 rounded">Terms</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                PT CLOSE HOUSE<br/>WEST SUMATERA
              </h1>
              <p className="text-xl mb-8 text-green-100">
                Perdagangan Besar Mesin, Peralatan dan Perlengkapan Pertanian Terpercaya di Sumatera Barat
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-yellow-500 text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors inline-flex items-center justify-center">
                  Hubungi Kami
                  <ChevronRight className="ml-2" size={20} />
                </a>
                <a href="#products" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors inline-flex items-center justify-center">
                  Lihat Produk
                </a>
              </div>
            </div>
            <div className="relative">
              <img src="/tractor-hero.jpg" alt="Modern Agricultural Tractor" className="w-full h-auto rounded-lg shadow-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Tentang Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solusi terdepan untuk kebutuhan pertanian modern Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-6">Mitra Terpercaya Pertanian Indonesia</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                PT CLOSE HOUSE WEST SUMATERA telah berdedikasi sebagai distributor utama mesin dan peralatan pertanian 
                berkualitas tinggi. Kami menyediakan solusi lengkap untuk meningkatkan produktivitas pertanian 
                di seluruh wilayah Sumatera Barat dan sekitarnya.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dengan pengalaman bertahun-tahun dan jaringan supplier terpercaya, kami memastikan setiap produk 
                yang kami sediakan memenuhi standar kualitas tertinggi dan sesuai dengan kebutuhan pertanian modern.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">100+</div>
                  <div className="text-gray-600">Produk Tersedia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                  <div className="text-gray-600">Pelanggan Puas</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-lg mr-4">
                    <Tractor className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Mesin Pertanian Modern</h4>
                    <p className="text-gray-600">Teknologi terkini untuk hasil pertanian maksimal</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-lg mr-4">
                    <Package className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Peralatan Lengkap</h4>
                    <p className="text-gray-600">Dari peralatan kecil hingga mesin industri</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-lg mr-4">
                    <Wrench className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Layanan Purna Jual</h4>
                    <p className="text-gray-600">Perawatan dan suku cadang tersedia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Produk Unggulan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kualitas terbaik untuk mendukung kesuksesan pertanian Anda
            </p>
          </div>

          {/* Showcase Image */}
          <div className="mb-12">
            <img src="/equipment-showcase.jpg" alt="Agricultural Equipment Showcase" className="w-full h-auto rounded-lg shadow-xl" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-green-500 to-green-600 h-48 flex items-center justify-center">
                <Tractor className="text-white" size={64} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-3">Traktor Pertanian</h3>
                <p className="text-gray-600 mb-4">
                  Berbagai jenis traktor dari ukuran kecil hingga industri untuk semua kebutuhan pertanian.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>• Traktor roda 2 dan 4</li>
                  <li>• Kapasitas berbagai ukuran</li>
                  <li>• Model terbaru dengan teknologi canggih</li>
                </ul>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 h-48 flex items-center justify-center">
                <Package className="text-white" size={64} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-3">Peralatan Panen</h3>
                <p className="text-gray-600 mb-4">
                  Mesin dan peralatan modern untuk proses panen yang efisien dan hasil maksimal.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>• Mesin perontok padi</li>
                  <li>• Combine harvester</li>
                  <li>• Pengering padi modern</li>
                </ul>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 h-48 flex items-center justify-center">
                <Wrench className="text-white" size={64} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-3">Perlengkapan Pertanian</h3>
                <p className="text-gray-600 mb-4">
                  Kelengkapan pendukung untuk optimalisasi seluruh proses pertanian.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>• Sistem irigasi modern</li>
                  <li>• Greenhouse equipment</li>
                  <li>• Tools dan aksesoris pertanian</li>
                </ul>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Hubungi Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tim kami siap membantu menemukan solusi pertanian terbaik untuk Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-green-800 mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-green-600 mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Alamat</h4>
                    <p className="text-gray-600">
                      Jl Solok Panyakalan Halaban Jorong Subarang,<br/>
                      Kel. Koto Baru, Kec. Kubung,<br/>
                      Kab. Solok, Provinsi Sumatera Barat
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="text-green-600 mr-4" size={24} />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Telepon</h4>
                    <p className="text-gray-600">0852-8570-3497</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="text-green-600 mr-4" size={24} />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">Email</h4>
                    <p className="text-gray-600">info@closehousewestsumatera.co.id</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-green-800 mb-6">Kirim Pesan</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Masukkan nama Anda" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Pesan</label>
                  <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Tulis pesan Anda di sini..."></textarea>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="PT CLOSE HOUSE WEST SUMATERA" className="h-12 w-auto mr-3" />
                <div>
                  <h3 className="text-xl font-bold">PT CLOSE HOUSE WEST SUMATERA</h3>
                  <p className="text-green-200 text-sm">Perdagangan Besar Mesin Pertanian</p>
                </div>
              </div>
              <p className="text-green-100 mb-4">
                Mitra terpercaya untuk semua kebutuhan mesin dan peralatan pertanian berkualitas tinggi di Sumatera Barat.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-100">
                <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Produk</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Kontak</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-green-100">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-200">
            <p>&copy; 2024 PT CLOSE HOUSE WEST SUMATERA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}