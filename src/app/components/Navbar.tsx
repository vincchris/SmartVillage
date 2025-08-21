// components/Navbar.jsx
import Link from 'next/link';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/90 backdrop-blur-lg shadow-xl border-b border-gray-100'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center group">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <span className="text-white font-bold text-lg">SV</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className={`text-2xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent transition-all duration-300 ${
                  !isScrolled ? 'text-white' : ''
                }`}>
                  Smart Village
                </span>
                <p className={`text-xs transition-all duration-300 ${
                  isScrolled ? 'text-gray-500' : 'text-emerald-200'
                }`}>Digital Innovation</p>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {['Home', 'Layanan', 'Monitoring', 'Komunitas', 'Tentang', 'Kontak'].map((item, index) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group hover:scale-105 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                    : 'text-white hover:text-emerald-200 hover:bg-white/10'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item}
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></div>
              </Link>
            ))}

            <div className="flex items-center space-x-3 ml-6">
              <button className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                isScrolled
                  ? 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                  : 'text-white hover:bg-white/10'
              }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>

              <button className="relative bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:from-emerald-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group overflow-hidden">
                <span className="relative z-10">Masuk</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            <button className={`p-2 rounded-xl transition-all duration-300 ${
              isScrolled
                ? 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                : 'text-white hover:bg-white/10'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>

            <button
              onClick={toggleMenu}
              className={`p-2 rounded-xl transition-all duration-300 ${
                isScrolled
                  ? 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <svg className="h-6 w-6 transition-transform duration-300" style={{ transform: isMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                {isMenuOpen ? (
                  <path fill="currentColor" d="M18.3 5.71a.996.996 0 000-1.41.996.996 0 00-1.41 0L12 9.19 7.11 4.3a.996.996 0 10-1.41 1.41L10.59 10.7 5.7 15.59a.996.996 0 000 1.41.996.996 0 001.41 0L12 12.81l4.89 4.89a.996.996 0 001.41-1.41L13.41 11.3l4.89-4.59z"/>
                ) : (
                  <path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-out ${
          isMenuOpen
            ? 'max-h-screen opacity-100 visible'
            : 'max-h-0 opacity-0 invisible'
        }`}>
          <div className="px-4 py-6 bg-white/95 backdrop-blur-lg rounded-2xl mt-4 shadow-2xl border border-gray-100 space-y-2">
            {['Home', 'Layanan', 'Monitoring', 'Komunitas', 'Tentang', 'Kontak'].map((item, index) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="block px-4 py-3 text-gray-700 hover:text-emerald-600 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-cyan-50 rounded-xl font-medium transition-all duration-300 transform hover:translate-x-2"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <button className="w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Masuk
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;