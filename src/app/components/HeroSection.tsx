import { useState, useEffect } from "react";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const slides = [
    {
      title: "Desa Pintar Masa Depan",
      subtitle: "🚀 Transformasi Digital Village",
      description: "Membangun ekosistem digital terintegrasi dengan teknologi IoT, AI, dan blockchain untuk menciptakan desa yang berkelanjutan dan inovatif.",
      features: ["IoT Monitoring", "Smart Agriculture", "Digital Governance"],
      bgGradient: "from-emerald-400 via-cyan-500 to-blue-600",
      pattern: "🏘️"
    },
    {
      title: "Smart Agriculture 4.0",
      subtitle: "🌱 Pertanian Cerdas Berbasis AI",
      description: "Revolusi pertanian dengan sensor IoT, analisis prediktif AI, dan otomasi untuk meningkatkan produktivitas hingga 40% sambil menghemat air 30%.",
      features: ["AI Prediction", "Sensor Network", "Automated Irrigation"],
      bgGradient: "from-green-400 via-emerald-500 to-teal-600",
      pattern: "🌾"
    },
    {
      title: "Environmental Intelligence",
      subtitle: "🌍 Monitoring Lingkungan Real-time",
      description: "Sistem monitoring lingkungan canggih dengan network sensor untuk menganalisis kualitas udara, air, dan tanah secara real-time.",
      features: ["Air Quality Index", "Water Analysis", "Soil Health"],
      bgGradient: "from-blue-400 via-indigo-500 to-purple-600",
      pattern: "🌍"
    }
  ];

  useEffect(() => {
    setIsVisible(true)
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden ">
      {/* Dynamic Animated Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bgGradient} transition-all duration-1000 ease-in-out`}>
        {/* Animated Mesh Gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-black/20"></div>
        </div>

        {/* Floating Geometric Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse backdrop-blur-sm"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-2xl animate-bounce delay-300 backdrop-blur-sm rotate-45"></div>
          <div className="absolute bottom-32 left-20 w-20 h-20 bg-white/10 rounded-full animate-pulse delay-700 backdrop-blur-sm"></div>
          <div className="absolute bottom-20 right-32 w-36 h-36 bg-white/10 rounded-full animate-bounce delay-1000 backdrop-blur-sm"></div>
          <div className="absolute top-1/2 w-16 h-16 bg-white/10 rounded-lg animate-spin delay-500 backdrop-blur-sm"></div>
          <div className="absolute top-1/3 left-10 w-28 h-28 bg-white/10 rounded-3xl animate-pulse delay-200 backdrop-blur-sm"></div>
        </div>

        {/* Animated Pattern Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            animation: 'float 20s ease-in-out infinite'
          }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Floating Icon */}
          <div className="mb-8 relative">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-white/20 backdrop-blur-lg rounded-full shadow-2xl border border-white/30 animate-bounce">
            <span className="text-6xl">{slides[currentSlide].pattern}</span>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse shadow-lg"></div>
          </div>

        {/* Title Section */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translatr-y-8 opacity-0'}`}>
          <p className="text-emerald-200 text-xl font-medium mb-4 tracking-wide">
            {slides[currentSlide].subtitle}
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-transparent animate-pulse">
              {slides[currentSlide].title.split(" ").map((word, index) => (
                <span key={index} className="inline-block" style={{ animationDelay: `${index * 200}ms`}}>
                  {word}&nbsp;
                </span>
              ))}
            </span>
          </h1>

          <p className="text-lg md:text-xl text/white-90 mb-8 max-w-4xl mx-auto leading-relaxed font-light">\
            {slides[currentSlide].description}
          </p>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {slides[currentSlide].features.map((feature, index) => (
              <span
              key={feature}
              className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms`}}
              >
                {feature}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative bg-white text-gray-800 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-gray-800 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
              <span className="relative z-10">🚀 Mulai Eksplorasi</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button className="group relative border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-gray-800 transition-all duration-300 transform hover:scale-105 backdrop:blur-sm">
              <span className="relative z-10">📚 Pelajari Lebih Lanjut</span>
            </button>
          </div>
        </div>
        </div>

        {/* Statistic Cards */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { number: "500+", label: "Smart Devices",  icon: "📱"},
            { number: "50+", label: "Smart Devices",  icon: "🏘️"},
            { number: "99.9%", label: "Smart Devices",  icon: "⚡"},
          ].map((stat, index) => (
            <div
            key={index}
            className="group bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-2xl"
            style={{ animationDelay: `${index * 200}ms`}}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-emerald-200 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Slide Navigation */}
        <div className="flex justify-center items-center mt-12 space-x-4">
          <button
          onClick={prevSlide}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                ? "bg-white w-8"
                : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
          onClick={nextSlide}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll Indikator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div className="flex flex-col items-center text-white">
        <p className="text-sm mb-2 font-light">Scroll untuk Explore</p>
           <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
      </div>
      </div>

      <style jsx>{`
      @keyframes float {
      0%, 100% {transform: translateY(0px)}
      50% {transform: translateX(-20px)}
      }
      `}</style>
    </section>
  )
}

export default HeroSection;