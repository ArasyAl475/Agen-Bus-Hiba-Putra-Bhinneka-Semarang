import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Bus, Car, Plane, ChevronRight, Menu, X, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const waNumber = "6281325138890";
  const waMessage = "Halo, saya ingin bertanya tentang tiket bus/travel dari agen Hiba Putra & Bhinneka Semarang.";
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-red-700/95 backdrop-blur-sm py-4 text-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <Bus className={`h-8 w-8 ${isScrolled ? 'text-red-600' : 'text-white'}`} />
              <div>
                <h1 className={`font-bold text-xl leading-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>Agen Bus Semarang</h1>
                <p className={`text-xs ${isScrolled ? 'text-slate-500' : 'text-red-100'}`}>Hiba Putra & Bhinneka</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('layanan')} className={`font-medium hover:text-red-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white'}`}>Layanan</button>
              <button onClick={() => scrollToSection('rute')} className={`font-medium hover:text-red-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white'}`}>Rute Populer</button>
              <button onClick={() => scrollToSection('tentang')} className={`font-medium hover:text-red-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white'}`}>Tentang Kami</button>
              <button onClick={() => scrollToSection('kontak')} className={`font-medium hover:text-red-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white'}`}>Kontak</button>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-sm">
                <Phone className="h-4 w-4" />
                Pesan Tiket
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={isScrolled ? 'text-slate-900' : 'text-white'}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 py-4 px-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('layanan')} className="text-left font-medium text-slate-700 py-2 border-b border-slate-50">Layanan</button>
            <button onClick={() => scrollToSection('rute')} className="text-left font-medium text-slate-700 py-2 border-b border-slate-50">Rute Populer</button>
            <button onClick={() => scrollToSection('tentang')} className="text-left font-medium text-slate-700 py-2 border-b border-slate-50">Tentang Kami</button>
            <button onClick={() => scrollToSection('kontak')} className="text-left font-medium text-slate-700 py-2 border-b border-slate-50">Kontak</button>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-2">
              <Phone className="h-5 w-5" />
              Hubungi via WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1920&auto=format&fit=crop" 
            alt="Bus di jalan raya" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-red-600/20 text-red-400 font-semibold text-sm mb-4 border border-red-500/30 backdrop-blur-sm">
              Agen Resmi PO Hiba Putra & Bhinneka
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Perjalanan Aman & Nyaman Bersama Kami
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Melayani pemesanan tiket bus, travel antar kota, dan layanan antar jemput Bandara Ahmad Yani dengan armada terbaik dan harga terjangkau.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/30">
                <Phone className="h-5 w-5" />
                Pesan Tiket Sekarang
              </a>
              <button onClick={() => scrollToSection('rute')} className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all">
                Lihat Rute
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-slate-300 text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Armada Terawat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Tepat Waktu</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>Harga Resmi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Layanan Kami</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Kami menyediakan berbagai solusi transportasi untuk memenuhi kebutuhan perjalanan Anda dengan aman dan nyaman.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                <Bus className="h-7 w-7 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Agen Tiket Bus</h3>
              <p className="text-slate-600 leading-relaxed">
                Melayani pemesanan tiket bus AKAP resmi untuk PO Hiba Putra dan PO Bhinneka dengan berbagai pilihan kelas armada.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Car className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Travel Mobil Sendiri</h3>
              <p className="text-slate-600 leading-relaxed">
                Layanan travel door-to-door menggunakan armada mobil pribadi yang nyaman, bersih, dan driver berpengalaman.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                <Plane className="h-7 w-7 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Antar Jemput Bandara</h3>
              <p className="text-slate-600 leading-relaxed">
                Layanan antar jemput khusus dari dan ke Bandara Internasional Jenderal Ahmad Yani Semarang, tepat waktu anti telat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes Section */}
      <section id="rute" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Rute Populer</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Pilihan rute perjalanan favorit pelanggan kami dengan jadwal keberangkatan setiap hari.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Route 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=800&auto=format&fit=crop" 
                alt="Bandung" 
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">Bandung <span className="text-slate-400 mx-1">↔</span> Sukabumi</h3>
                </div>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-slate-600 text-sm">
                    <Clock className="h-4 w-4 mr-2 text-red-500" />
                    <span>Keberangkatan Pagi & Malam</span>
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <Bus className="h-4 w-4 mr-2 text-red-500" />
                    <span>Bus Eksekutif & VIP</span>
                  </div>
                </div>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 font-semibold py-2.5 rounded-lg transition-colors border border-slate-200 hover:border-red-200">
                  Cek Jadwal
                </a>
              </div>
            </div>

            {/* Route 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=800&auto=format&fit=crop" 
                alt="Jakarta" 
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">Sukabumi <span className="text-slate-400 mx-1">↔</span> Jakarta</h3>
                </div>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-slate-600 text-sm">
                    <Clock className="h-4 w-4 mr-2 text-red-500" />
                    <span>Keberangkatan Setiap Jam</span>
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <Bus className="h-4 w-4 mr-2 text-red-500" />
                    <span>Bus AC & Travel</span>
                  </div>
                </div>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 font-semibold py-2.5 rounded-lg transition-colors border border-slate-200 hover:border-red-200">
                  Cek Jadwal
                </a>
              </div>
            </div>

            {/* Route 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=800&auto=format&fit=crop" 
                alt="Cianjur" 
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">Sukabumi <span className="text-slate-400 mx-1">↔</span> Cianjur</h3>
                </div>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-slate-600 text-sm">
                    <Clock className="h-4 w-4 mr-2 text-red-500" />
                    <span>Keberangkatan Reguler</span>
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <Car className="h-4 w-4 mr-2 text-red-500" />
                    <span>Travel Door to Door</span>
                  </div>
                </div>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 font-semibold py-2.5 rounded-lg transition-colors border border-slate-200 hover:border-red-200">
                  Cek Jadwal
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=800&auto=format&fit=crop" 
                  alt="Kantor Agen Bus" 
                  className="rounded-2xl shadow-xl object-cover h-[400px] w-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-2xl shadow-lg hidden md:block">
                  <p className="text-3xl font-bold mb-1">10+</p>
                  <p className="text-sm font-medium opacity-90">Tahun Pengalaman</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Tentang Kami</h2>
              <div className="w-16 h-1 bg-red-600 rounded-full mb-6"></div>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Kami adalah agen resmi penjualan tiket bus PO Hiba Putra dan PO Bhinneka yang berlokasi strategis di Kalibanteng Kulon, Kota Semarang. Kami berdedikasi untuk memberikan layanan transportasi darat yang aman, nyaman, dan terpercaya bagi masyarakat.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Selain melayani tiket bus antar kota, kami juga menyediakan layanan travel menggunakan armada mobil pribadi yang terawat, serta layanan khusus antar jemput Bandara Internasional Jenderal Ahmad Yani Semarang.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Resmi & Terpercaya</h4>
                    <p className="text-sm text-slate-500 mt-1">Agen resmi terdaftar</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Pelayanan Ramah</h4>
                    <p className="text-sm text-slate-500 mt-1">Customer service 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hubungi Kami</h2>
            <div className="w-20 h-1 bg-red-500 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Kunjungi agen kami atau hubungi via WhatsApp untuk pemesanan tiket dan informasi jadwal keberangkatan.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700">
                <h3 className="text-2xl font-bold mb-6">Informasi Kontak</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-red-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Alamat Agen</h4>
                      <p className="text-slate-400 leading-relaxed">
                        Jl. Siliwangi No.468, Kalibanteng Kulon,<br />
                        Kec. Semarang Barat, Kota Semarang,<br />
                        Jawa Tengah 50145
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">WhatsApp / Telepon</h4>
                      <p className="text-slate-400 mb-2">0813-2513-8890</p>
                      <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-green-400 hover:text-green-300 transition-colors">
                        Chat WhatsApp Sekarang <ChevronRight className="h-4 w-4 ml-1" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Jam Operasional</h4>
                      <p className="text-slate-400">Senin - Minggu: 06:00 - 22:00 WIB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-slate-800 p-2 rounded-2xl border border-slate-700 h-[400px] lg:h-auto">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.2260662369666!2d110.386225!3d-6.9827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTgnNTcuNyJTIDExMMKwMjMnMTAuNCJF!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '0.75rem' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Agen Bus Semarang"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Bus className="h-6 w-6 text-red-600" />
            <span className="font-bold text-white">Agen Bus Semarang</span>
          </div>
          <p className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Agen Bus Hiba Putra & Bhinneka Semarang. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={waLink} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Hubungi via WhatsApp"
      >
        <Phone className="h-7 w-7" />
        <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-semibold py-2 px-4 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Pesan Tiket Sekarang
        </span>
      </a>
    </div>
  );
}
