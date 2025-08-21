// components/Footer.jsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v22H20v-1.5zM0 20h2v20H0V20z'/%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Brand Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-6 group">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                  <span className="text-white font-bold text-xl">SV</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-transparent">
                  Smart Village
                </span>
                <p className="text-emerald-300 text-sm font-medium">Digital Village Innovation</p>
              </div>
            </div>

            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Membangun masa depan desa Indonesia melalui teknologi digital yang berkelanjutan. Kami berkomitmen menciptakan ekosistem smart village yang memberdayakan masyarakat dan mengoptimalkan sumber daya lokal.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              {[
                { icon: "facebook", color: "from-blue-500 to-blue-600" },
                { icon: "twitter", color: "from-sky-400 to-sky-500" },
                { icon: "instagram", color: "from-pink-500 to-purple-600" },
                { icon: "linkedin", color: "from-blue-600 to-blue-700" },
                { icon: "youtube", color: "from-red-500 to-red-600" }
              ].map((social, index) => (
                <a
                  key={social.icon}
                  href="#"
                  className={`group w-12 h-12 bg-gradient-to-br ${social.color} rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-${social.icon}-500/25 transition-all duration-300 hover:scale-110 hover:-translate-y-1`}
                >
                  <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    {social.icon === 'facebook' && (
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    )}
                    {social.icon === 'twitter' && (
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    )}
                    {social.icon === 'instagram' && (
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.402-.09.389-.293 1.177-.334 1.345-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                    )}
                    {social.icon === 'linkedin' && (
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    )}
                    {social.icon === 'youtube' && (
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">
                Navigasi Utama
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Beranda", href: "/" },
                  { name: "Tentang Kami", href: "/about" },
                  { name: "Layanan Digital", href: "/services" },
                  { name: "Portfolio", href: "/portfolio" },
                  { name: "Blog & News", href: "/blog" },
                  { name: "Kontak", href: "/contact" }
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-all duration-300 flex items-center space-x-2 group"
                    >
                      <svg className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                      </svg>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Smart Solutions */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                Smart Solutions
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "🌾 Smart Agriculture", href: "/services/agriculture" },
                  { name: "🌍 Environmental Monitor", href: "/services/environment" },
                  { name: "🏛️ Digital Governance", href: "/services/governance" },
                  { name: "🌐 Smart Tourism", href: "/services/tourism" },
                  { name: "🛒 Digital Marketplace", href: "/services/marketplace" },
                  { name: "📊 Data Analytics", href: "/services/analytics" }
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-all duration-300 flex items-center space-x-2 group"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Resources */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-transparent bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text">
                Support & Resources
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "📚 Documentation", href: "/docs" },
                  { name: "💬 Community Forum", href: "/community" },
                  { name: "🎓 Training Center", href: "/training" },
                  { name: "🔧 Technical Support", href: "/support" },
                  { name: "📈 Case Studies", href: "/case-studies" },
                  { name: "🎯 Roadmap", href: "/roadmap" }
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-all duration-300 flex items-center space-x-2 group"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-16 p-8 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-3xl border border-gray-700 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-center mb-8 text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">
            Hubungi Kami
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "📍",
                title: "Alamat Kantor",
                content: "Jl. Teknologi Digital No. 123\nKawasan Smart Village\nJakarta, Indonesia 12345",
                gradient: "from-emerald-500 to-teal-600"
              },
              {
                icon: "📞",
                title: "Hubungi Langsung",
                content: "+62 21-8765-4321\n+62 812-3456-7890\nWhatsApp: +62 856-7890-1234",
                gradient: "from-blue-500 to-cyan-600"
              },
              {
                icon: "✉️",
                title: "Email Support",
                content: "info@smartvillage.id\nsupport@smartvillage.id\npartnership@smartvillage.id",
                gradient: "from-purple-500 to-pink-600"
              }
            ].map((contact, index) => (
              <div key={index} className="group text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${contact.gradient} rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 mb-4`}>
                  <span className="text-2xl">{contact.icon}</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-3">{contact.title}</h4>
                <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">{contact.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">
              📧 Subscribe Newsletter
            </h3>
            <p className="text-gray-300 mb-8">
              Dapatkan update terbaru tentang perkembangan teknologi smart village dan tips implementasi digital
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 px-6 py-3 rounded-xl bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              />
              <button className="bg-gradient-to-r from-emerald-500 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Smart Village Indonesia. All rights reserved.
              </p>
              <div className="flex items-center space-x-2 text-emerald-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium">System Status: All Services Online</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-end items-center space-x-6">
              {[
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
                { name: "Cookie Policy", href: "/cookies" },
                { name: "Sitemap", href: "/sitemap" }
              ].map((link, index) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-emerald-400 text-sm transition-colors duration-300 relative group"
                >
                  {link.name}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></div>
                </Link>
              ))}
            </div>
          </div>

          {/* Additional Footer Info */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {[
              { label: "Desa Terhubung", value: "50+", icon: "🏘️" },
              { label: "IoT Devices", value: "500+", icon: "📱" },
              { label: "Active Users", value: "10K+", icon: "👥" },
              { label: "Success Rate", value: "99.9%", icon: "✅" }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Made with Love */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm flex items-center justify-center space-x-2">
              <span>Made with</span>
              <span className="text-red-400 animate-pulse">❤️</span>
              <span>for Indonesian Villages</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;