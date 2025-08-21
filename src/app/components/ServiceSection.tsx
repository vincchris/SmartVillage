// components/ServicesSection.jsx
import { useState, useRef, useEffect } from 'react';

const ServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const services = [
    {
      icon: "🌾",
      title: "Smart Agriculture",
      subtitle: "Pertanian Cerdas 4.0",
      description: "Sistem monitoring tanaman dengan sensor IoT, AI prediction untuk cuaca, dan automated irrigation untuk meningkatkan hasil panen hingga 40%.",
      features: ["Sensor Tanah Real-time", "Prediksi Cuaca AI", "Irigasi Otomatis", "Analisis Hasil Panen"],
      color: "from-green-400 to-emerald-600",
      bgPattern: "agricultural",
      stats: { increase: "+40%", metric: "Hasil Panen" }
    },
    {
      icon: "🌍",
      title: "Environmental Monitoring",
      subtitle: "Monitoring Lingkungan",
      description: "Network sensor canggih untuk monitoring kualitas udara, air, dan tanah secara real-time dengan dashboard analytics yang komprehensif.",
      features: ["Air Quality Index", "Water Quality Test", "Soil Health Monitor", "Pollution Alerts"],
      color: "from-blue-400 to-cyan-600",
      bgPattern: "environmental",
      stats: { increase: "24/7", metric: "Monitoring" }
    },
    {
      icon: "🏛️",
      title: "Digital Governance",
      subtitle: "E-Government System",
      description: "Platform digital terintegrasi untuk layanan pemerintahan desa, dari administrasi hingga partisipasi publik yang transparan dan efisien.",
      features: ["Online Services", "Digital Documents", "Public Participation", "Transparent Budgeting"],
      color: "from-purple-400 to-indigo-600",
      bgPattern: "governance",
      stats: { increase: "90%", metric: "Efficiency" }
    },
    {
      icon: "🌐",
      title: "Smart Tourism",
      subtitle: "Wisata Digital",
      description: "Platform tourism digital dengan AR/VR experience, booking system terintegrasi, dan personalized recommendation untuk wisatawan.",
      features: ["AR/VR Tours", "Smart Booking", "Digital Maps", "Review System"],
      color: "from-orange-400 to-red-600",
      bgPattern: "tourism",
      stats: { increase: "+200%", metric: "Visitors" }
    },
    {
      icon: "🛒",
      title: "Digital Marketplace",
      subtitle: "E-Commerce Desa",
      description: "Marketplace khusus produk lokal desa dengan integrated payment, logistics tracking, dan digital marketing tools untuk UMKM.",
      features: ["Local Products", "Payment Gateway", "Logistics Tracking", "Marketing Tools"],
      color: "from-pink-400 to-rose-600",
      bgPattern: "marketplace",
      stats: { increase: "+150%", metric: "UMKM Income" }
    },
    {
      icon: "📊",
      title: "Data Analytics",
      subtitle: "Business Intelligence",
      description: "Advanced analytics dan AI-powered insights untuk decision making yang lebih baik dengan predictive modeling dan real-time dashboards.",
      features: ["Predictive Analytics", "Real-time Dashboard", "AI Insights", "Custom Reports"],
      color: "from-teal-400 to-green-600",
      bgPattern: "analytics",
      stats: { increase: "85%", metric: "Better Decisions" }
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-full opacity-30 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-30 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-pink-100 to-orange-100 rounded-full opacity-20 blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-20 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-2xl mb-6 shadow-xl">
            <span className="text-2xl">⚡</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 bg-clip-text text-transparent mb-6">
            Layanan Digital Terdepan
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Solusi teknologi terintegrasi untuk membangun ekosistem desa pintar yang berkelanjutan dan inovatif
          </p>

          {/* Stats Row */}
          <div className="flex justify-center items-center space-x-8 mt-8">
            {['50+ Villages', '500+ Devices', '99.9% Uptime'].map((stat, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full animate-pulse"></div>
                <span className="text-gray-600 font-medium">{stat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-4 border border-gray-100 overflow-hidden ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>

              {/* Floating Icon */}
              <div className="relative mb-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                  <span className="text-3xl">{service.icon}</span>
                </div>

                {/* Stats Badge */}
                <div className="absolute -top-2 -right-2 bg-white rounded-full px-3 py-1 shadow-lg border-2 border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs font-bold text-gray-800">{service.stats.increase}</span>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-emerald-600 font-semibold text-sm mb-4 uppercase tracking-wide">
                  {service.subtitle}
                </p>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      style={{ transitionDelay: `${featureIndex * 100}ms` }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full`}></div>
                      <span className="text-sm text-gray-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <div className="flex justify-between items-center">
                  <button className={`px-6 py-3 bg-gradient-to-r ${service.color} text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 opacity-0 group-hover:opacity-100`}>
                    Pelajari Lebih Lanjut
                  </button>

                  <div className="text-right opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-2xl font-bold text-gray-800">{service.stats.increase}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{service.stats.metric}</p>
                  </div>
                </div>
              </div>

              {/* Hover Effect Background Pattern */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className={`text-center mt-20 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '800ms' }}>
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50 opacity-50"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                Siap Membangun Desa Pintar? 🚀
              </h3>

              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Bergabunglah dengan 50+ desa yang telah merasakan transformasi digital. Konsultasi gratis dengan tim expert kami!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-emerald-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group">
                  <span className="flex items-center space-x-2">
                    <span>💬 Konsultasi Gratis</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </span>
                </button>

                <button className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105">
                  📞 Hubungi Kami
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex justify-center items-center space-x-8 mt-8 text-gray-500">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm font-medium">Response selama 24 Jam</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm font-medium">Tim Expert Berpengalaman</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm font-medium">Implementasi Terbukti</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;