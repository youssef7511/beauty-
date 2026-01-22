export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-pink-100 via-rose-50 to-pink-50 mt-16 px-4 py-12 md:py-16 overflow-hidden">
      {/* Animated background decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-rose-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-32 right-20 text-4xl opacity-20 animate-bounce" style={{animationDuration: '3s'}}>💄</div>
      <div className="absolute bottom-40 left-20 text-4xl opacity-20 animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}>✨</div>
      <div className="absolute top-1/3 left-32 text-3xl opacity-20 animate-bounce hidden md:block" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}>💅</div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Badge */}
        <div className="inline-block mb-4 sm:mb-6 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
          <span className="text-rose-500 text-xs sm:text-sm font-medium">✨ Bienvenue chez Beauté Divine</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-rose-600 via-pink-500 to-rose-500 bg-clip-text text-transparent mb-4 md:mb-6 drop-shadow-md leading-tight">
          Révélez Votre Beauté Naturelle
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed max-w-xl mx-auto">
          Institut d'esthétique et de bien-être à Tunis — où l'excellence rencontre l'élégance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="tel:+21626595445" 
            className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full font-bold hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-300/50 transition-all duration-300 text-sm sm:text-base"
          >
            <span className="group-hover:animate-pulse">📞</span> Appelez-nous
          </a>
          <a 
            href="#services" 
            className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white/80 backdrop-blur-sm text-rose-500 border-2 border-rose-400 rounded-full font-bold hover:bg-rose-50 hover:border-rose-500 hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
          >
            Découvrir nos services
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
        
        {/* Scroll indicator */}
        <div className="mt-12 md:mt-16 animate-bounce">
          <a href="#services" className="text-rose-400 hover:text-rose-500 transition-colors">
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}