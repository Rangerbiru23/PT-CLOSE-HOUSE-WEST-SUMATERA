'use client';

import { useState } from 'react';
import { Menu, X, ArrowLeft, Shield, Eye, Lock, Database, UserCheck, Cookie, FileText } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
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
              <Link href="/privacy" className="hover:text-green-200 transition-colors font-semibold">Privacy</Link>
              <Link href="/terms" className="hover:text-green-200 transition-colors">Terms</Link>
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
              <Link href="/privacy" className="block px-3 py-2 hover:bg-green-700 rounded font-semibold">Privacy</Link>
              <Link href="/terms" className="block px-3 py-2 hover:bg-green-700 rounded">Terms</Link>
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
            <span className="text-green-600 font-medium">Privacy Policy</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <Shield className="text-green-600" size={40} />
            </div>
            <h1 className="text-4xl font-bold text-green-800 mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kebijakan Privasi PT CLOSE HOUSE WEST SUMATERA
            </p>
            <p className="text-gray-500 mt-2">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Eye className="mr-3 text-green-600" size={24} />
                Pendahuluan
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Selamat datang di PT CLOSE HOUSE WEST SUMATERA. Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. 
                  Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat menggunakan 
                  website dan layanan kami.
                </p>
                <p>
                  Dengan menggunakan website kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini. Jika Anda tidak setuju dengan 
                  praktik ini, mohon jangan menggunakan website kami.
                </p>
              </div>
            </section>

            {/* Information Collection */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Database className="mr-3 text-green-600" size={24} />
                Informasi yang Kami Kumpulkan
              </h2>
              <div className="text-gray-600 space-y-4">
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Informasi Pribadi</h3>
                  <p className="mb-2">Kami dapat mengumpulkan informasi pribadi berikut:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Nama lengkap</li>
                    <li>Alamat email</li>
                    <li>Nomor telepon</li>
                    <li>Alamat pengiriman</li>
                    <li>Informasi perusahaan (jika berlaku)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Informasi Teknis</h3>
                  <p className="mb-2">Kami secara otomatis mengumpulkan informasi teknis:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Alamat IP</li>
                    <li>Jenis browser dan versi</li>
                    <li>Sistem operasi</li>
                    <li>Informasi perangkat</li>
                    <li>Data penggunaan website</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <UserCheck className="mr-3 text-green-600" size={24} />
                Cara Kami Menggunakan Informasi
              </h2>
              <div className="text-gray-600 space-y-4">
                <p>Kami menggunakan informasi yang kami kumpulkan untuk:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Menyediakan dan meningkatkan layanan kami</li>
                  <li>Memproses permintaan dan transaksi Anda</li>
                  <li>Memberikan informasi produk dan penawaran khusus</li>
                  <li>Merespons pertanyaan dan permintaan dukungan</li>
                  <li>Mengirimkan komunikasi terkait layanan</li>
                  <li>Mematuhi kewajiban hukum dan peraturan</li>
                  <li>Melindungi hak, privasi, keamanan, dan properti kami</li>
                </ul>
              </div>
            </section>

            {/* Data Protection */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Lock className="mr-3 text-green-600" size={24} />
                Keamanan Data
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  PT CLOSE HOUSE WEST SUMATERA berkomitmen untuk melindungi keamanan data pribadi Anda. Kami menerapkan berbagai 
                  langkah keamanan teknis dan organisasi untuk mencegah akses tidak sah, penguburan, perubahan, atau penghancuran 
                  data pribadi Anda.
                </p>
                <p>
                  Langkah-langkah keamanan yang kami terapkan meliputi:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Enkripsi data saat transmisi dan penyimpanan</li>
                  <li>Akses terbatas ke data pribadi</li>
                  <li>Pemantauan keamanan berkelanjutan</li>
                  <li>Prosedur backup dan recovery</li>
                  <li>Pelatihan reguler staf tentang keamanan data</li>
                </ul>
              </div>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <Cookie className="mr-3 text-green-600" size={24} />
                Cookies dan Teknologi Pelacakan
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Website kami menggunakan cookies dan teknologi pelacakan serupa untuk meningkatkan pengalaman pengguna dan 
                  menganalisis penggunaan website. Cookie adalah file teks kecil yang disimpan di browser Anda.
                </p>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Jenis Cookies yang Kami Gunakan:</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li><strong>Cookies Esensial:</strong> Diperlukan untuk fungsi dasar website</li>
                    <li><strong>Cookies Performa:</strong> Mengumpulkan informasi tentang penggunaan website</li>
                    <li><strong>Cookies Fungsional:</strong> Mengingat preferensi dan pengaturan Anda</li>
                    <li><strong>Cookies Pemasaran:</strong> Digunakan untuk menampilkan iklan yang relevan</li>
                  </ul>
                </div>
                <p>
                  Anda dapat mengatur browser untuk menolak cookies atau memberi tahu Anda saat cookies dikirim. Namun, 
                  beberapa fitur website mungkin tidak berfungsi dengan baik tanpa cookies.
                </p>
              </div>
            </section>

            {/* Third Party Sharing */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                <FileText className="mr-3 text-green-600" size={24} />
                Berbagi dengan Pihak Ketiga
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Kami tidak menjual, menyewakan, atau memperdagangkan informasi pribadi Anda kepada pihak ketiga. Kami hanya 
                  berbagi informasi Anda dalam keadaan berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Dengan persetujuan Anda yang jelas</li>
                  <li>Untuk memproses transaksi atau menyediakan layanan yang Anda minta</li>
                  <li>Dengan penyedia layanan tepercaya yang membantu operasi website kami</li>
                  <li>Untuk mematuhi hukum, peraturan, atau proses hukum</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan kami atau orang lain</li>
                </ul>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Hak Anda</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Sebagai subjek data, Anda memiliki hak-hak berikut terkait data pribadi Anda:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Hak Akses:</strong> Meminta salinan data pribadi yang kami simpan</li>
                  <li><strong>Hak Koreksi:</strong> Memperbaiki data pribadi yang tidak akurat</li>
                  <li><strong>Hak Penghapusan:</strong> Meminta penghapusan data pribadi Anda</li>
                  <li><strong>Hak Pembatasan:</strong> Membatasi pemrosesan data pribadi Anda</li>
                  <li><strong>Hak Portabilitas:</strong> Menerima data dalam format terstruktur</li>
                  <li><strong>Hak Menolak:</strong> Menolak pemrosesan data pribadi Anda</li>
                </ul>
                <p>
                  Untuk menggunakan hak-hak ini, silakan hubungi kami melalui informasi kontak yang tersedia.
                </p>
              </div>
            </section>

            {/* Children Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Privasi Anak</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Website kami tidak ditujukan untuk anak-anak di bawah 18 tahun. Kami tidak sengaja mengumpulkan informasi 
                  pribadi dari anak-anak. Jika kami mengetahui bahwa kami telah mengumpulkan informasi pribadi dari anak 
                  di bawah 18 tahun, kami akan mengambil langkah-langkah untuk menghapus informasi tersebut segera.
                </p>
              </div>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Perubahan Kebijakan</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  PT CLOSE HOUSE WEST SUMATERA dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Kami akan memberi tahu 
                  Anda tentang perubahan signifikan dengan:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Memposting kebijakan yang diperbarui di website</li>
                  <li>Mengirim email notifikasi (jika berlaku)</li>
                  <li>Menampilkan pemberitahuan di website</li>
                </ul>
                <p>
                  Perubahan akan berlaku segera setelah diposting. Kami menyarankan Anda untuk secara berkala meninjau 
                  Kebijakan Privasi ini.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-green-800 mb-4">Informasi Kontak</h2>
              <div className="text-gray-600 space-y-4 leading-relaxed">
                <p>
                  Jika Anda memiliki pertanyaan, komentar, atau kekhawatiran tentang Kebijakan Privasi ini atau praktik 
                  privasi kami, silakan hubungi kami:
                </p>
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <p className="mb-2"><strong>PT CLOSE HOUSE WEST SUMATERA</strong></p>
                  <p className="mb-1">Jl Solok Panyakalan Halaban Jorong Subarang</p>
                  <p className="mb-1">Kel. Koto Baru, Kec. Kubung</p>
                  <p className="mb-1">Kab. Solok, Provinsi Sumatera Barat</p>
                  <p className="mb-1">Telepon: 0852-8570-3497</p>
                  <p>Email: privacy@closehousewestsumatera.co.id</p>
                </div>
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
                <li><Link href="/privacy" className="hover:text-white transition-colors font-semibold">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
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