'use client';

import { useState } from 'react';
import { Menu, X, ArrowLeft, FileText, Shield, AlertCircle, CheckCircle, Gavel, Users, Package } from 'lucide-react';
import Link from 'next/link';

export default function TermsAndConditions() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-green-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <img src="/logo.png" alt="PT CLOSE HOUSE WEST SUMATERA" className="h-10 w-auto mr-3" />
                <div className="hidden md:block">
                  <h1 className="text-xl font-bold">PT CLOSE HOUSE WEST SUMATERA</h1>
                  <p className="text-xs text-green-200">Perdagangan Besar Mesin Pertanian</p>
                </div>
              </Link>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-green-200 transition-colors">Beranda</Link>
              <Link href="/" className="hover:text-green-200 transition-colors">Tentang Kami</Link>
              <Link href="/" className="hover:text-green-200 transition-colors">Produk</Link>
              <Link href="/" className="hover:text-green-200 transition-colors">Kontak</Link>
              <Link href="/privacy" className="hover:text-green-200 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-green-200 transition-colors font-semibold">Terms</Link>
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
              <Link href="/" className="block px-3 py-2 hover:bg-green-700 rounded">Beranda</Link>
              <Link href="/" className="block px-3 py-2 hover:bg-green-700 rounded">Tentang Kami</Link>
              <Link href="/" className="block px-3 py-2 hover:bg-green-700 rounded">Produk</Link>
              <Link href="/" className="block px-3 py-2 hover:bg-green-700 rounded">Kontak</Link>
              <Link href="/privacy" className="block px-3 py-2 hover:bg-green-700 rounded">Privacy</Link>
              <Link href="/terms" className="block px-3 py-2 hover:bg-green-700 rounded font-semibold">Terms</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 transition-colors flex items-center">
              <ArrowLeft size={16} className="mr-2" />
              Beranda
            </Link>
            <span className="mx-2">/</span>
            <span className="text-green-600 font-medium">Terms & Conditions</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <Gavel className="text-green-600" size={40} />
            </div>
            <h1 className="text-4xl font-bold text-green-800 mb-4">Terms & Conditions</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Syarat dan Ketentuan Layanan PT CLOSE HOUSE WEST SUMATERA
            </p>
            <p className="text-gray-500 mt-2">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <FileText className="mr-3 text-green-600" size={24} />
                Pendahuluan
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Selamat datang di website PT CLOSE HOUSE WEST SUMATERA. Syarat dan Ketentuan ini mengatur penggunaan 
                  website, produk, dan layanan yang kami sediakan. Dengan mengakses atau menggunakan website kami, 
                  Anda setuju untuk terikat oleh syarat dan ketentuan ini.
                </p>
                <p>
                  Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, Anda tidak boleh 
                  mengakses atau menggunakan website kami.
                </p>
              </div>
            </section>

            {/* Definitions */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Definisi</h2>
              <div className="text-gray-600 space-y-4">
                <p>Dalam Syarat dan Ketentuan ini, istilah-istilah berikut memiliki arti sebagai berikut:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>"Perusahaan"</strong> merujuk pada PT CLOSE HOUSE WEST SUMATERA</li>
                  <li><strong>"Website"</strong> merujuk pada situs web resmi Perusahaan</li>
                  <li><strong>"Pelanggan"</strong> merujuk pada individu atau entitas yang menggunakan layanan kami</li>
                  <li><strong>"Produk"</strong> merujuk pada mesin, peralatan, dan perlengkapan pertanian yang kami jual</li>
                  <li><strong>"Layanan"</strong> merujuk pada semua layanan yang kami sediakan terkait produk pertanian</li>
                </ul>
              </div>
            </section>

            {/* Use of Website */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Users className="mr-3 text-green-600" size={24} />
                Penggunaan Website
              </h2>
              <div className="text-gray-600 space-y-4">
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Yang Diperbolehkan:</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Melihat dan mengunduh informasi untuk penggunaan pribadi</li>
                    <li>Menghubungi kami untuk pertanyaan produk</li>
                    <li>Membuat permintaan penawaran produk</li>
                    <li>Menggunakan website sesuai dengan hukum yang berlaku</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Yang Dilarang:</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Menggunakan website untuk kegiatan ilegal atau tidak sah</li>
                    <li>Mencoba merusak atau mengganggu operasi website</li>
                    <li>Menggunakan konten website untuk tujuan komersial tanpa izin</li>
                    <li>Mengirimkan virus atau malware melalui website</li>
                    <li>Mengumpulkan data pengguna lain secara tidak sah</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Products and Services */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Package className="mr-3 text-green-600" size={24} />
                Produk dan Layanan
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Informasi Produk</h3>
                  <p>
                    Kami berusaha untuk menyajikan informasi produk yang akurat dan lengkap. Namun, kami tidak menjamin 
                    bahwa semua informasi bebas dari kesalahan. Spesifikasi produk dapat berubah tanpa pemberitahuan sebelumnya.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Harga dan Pembayaran</h3>
                  <p>
                    Harga produk dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya. Harga yang tercantum di website 
                    belum termasuk biaya pengiriman dan pajak yang berlaku. Metode pembayaran yang tersedia akan diinformasikan 
                    saat konfirmasi pesanan.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Pengiriman</h3>
                  <p>
                    Waktu pengiriman dapat bervariasi tergantung pada lokasi dan ketersediaan produk. Kami akan memberikan 
                    estimasi waktu pengiriman saat konfirmasi pesanan. Biaya pengiriman akan ditanggung oleh pembeli kecuali 
                    disepakati lain.
                  </p>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Hak Kekayaan Intelektual</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Semua konten di website ini, termasuk namun tidak terbatas pada teks, gambar, logo, desain, dan software, 
                  dilindungi oleh hak cipta, merek dagang, dan hak kekayaan intelektual lainnya.
                </p>
                <p>
                  Anda tidak boleh menggunakan, mereproduksi, atau mendistribusikan konten kami tanpa izin tertulis dari 
                  PT CLOSE HOUSE WEST SUMATERA.
                </p>
              </div>
            </section>

            {/* Warranty and Liability */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Shield className="mr-3 text-green-600" size={24} />
                Garansi dan Tanggung Jawab
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Garansi Produk</h3>
                  <p>
                    Produk yang kami jual dilengkapi dengan garansi dari produsen. Syarat dan ketentuan garansi mengikuti 
                    kebijakan masing-masing produsen. Kami akan membantu proses klaim garansi sesuai prosedur yang berlaku.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Batasan Tanggung Jawab</h3>
                  <p>
                    PT CLOSE HOUSE WEST SUMATERA tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, 
                    atau konsekuensial yang timbul dari penggunaan produk atau layanan kami, sejauh diizinkan oleh hukum.
                  </p>
                </div>
              </div>
            </section>

            {/* User Obligations */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <CheckCircle className="mr-3 text-green-600" size={24} />
                Kewajiban Pengguna
              </h2>
              <div className="text-gray-600 space-y-4">
                <p>Sebagai pengguna website kami, Anda setuju untuk:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Memberikan informasi yang akurat dan lengkap</li>
                  <li>Memperbarui informasi Anda secara berkala</li>
                  <li>Menjaga kerahasiaan informasi akun Anda</li>
                  <li>Tidak menggunakan website untuk kegiatan penipuan</li>
                  <li>Mematuhi semua hukum dan peraturan yang berlaku</li>
                  <li>Tidak mengganggu pengguna lain dalam menggunakan website</li>
                </ul>
              </div>
            </section>

            {/* Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Privasi</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Privasi Anda penting bagi kami. Penggunaan informasi pribadi Anda diatur oleh Kebijakan Privasi kami. 
                  Dengan menggunakan website kami, Anda setuju dengan pengumpulan dan penggunaan informasi sebagaimana 
                  dijelaskan dalam Kebijakan Privasi.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Pengakhiran</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Kami berhak untuk menghentikan atau menangguhkan akses Anda ke website kami, baik sementara maupun 
                  permanen, tanpa pemberitahuan sebelumnya, jika kami menentukan bahwa Anda telah melanggar syarat dan 
                  ketentuan ini.
                </p>
              </div>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Perubahan Syarat dan Ketentuan</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  PT CLOSE HOUSE WEST SUMATERA berhak untuk mengubah syarat dan ketentuan ini kapan saja. Perubahan akan 
                  berlaku efektif segera setelah diposting di website. Kami akan memberi tahu pengguna tentang perubahan 
                  signifikan melalui website atau email.
                </p>
                <p>
                  Penggunaan website Anda setelah perubahan menunjukkan penerimaan Anda terhadap syarat dan ketentuan yang diperbarui.
                </p>
              </div>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Penyelesaian Sengketa</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Sengketa yang timbul dari atau terkait dengan syarat dan ketentuan ini akan diselesaakan melalui 
                  negosiasi baik hati terlebih dahulu. Jika tidak dapat diselesaikan, sengketa akan diajukan ke pengadilan 
                  di Kabupaten Solok, Provinsi Sumatera Barat.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Informasi Kontak</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
                </p>
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <p className="mb-2"><strong>PT CLOSE HOUSE WEST SUMATERA</strong></p>
                  <p className="mb-1">Jl Solok Panyakalan Halaban Jorong Subarang</p>
                  <p className="mb-1">Kel. Koto Baru, Kec. Kubung</p>
                  <p className="mb-1">Kab. Solok, Provinsi Sumatera Barat</p>
                  <p className="mb-1">Telepon: 0852-8570-3497</p>
                  <p>Email: legal@closehousewestsumatera.co.id</p>
                </div>
              </div>
            </section>

            {/* Agreement */}
            <section className="border-t-2 border-green-200 pt-8">
              <div className="text-center">
                <AlertCircle className="text-green-600 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold text-green-800 mb-4">Persetujuan Anda</h3>
                <p className="text-gray-600 leading-relaxed">
                  Dengan menggunakan website PT CLOSE HOUSE WEST SUMATERA, Anda menyatakan bahwa Anda telah membaca, 
                  memahami, dan setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan 
                  bagian mana pun, harap jangan menggunakan website kami.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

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
                <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
                <li><Link href="/" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="/" className="hover:text-white transition-colors">Produk</Link></li>
                <li><Link href="/" className="hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-green-100">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors font-semibold">Terms & Conditions</Link></li>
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