export default function About() {
  return (
    <section id="apropos" className="relative bg-gradient-to-br from-pink-50 via-white to-rose-50 py-16 md:py-24 px-4 sm:px-6 md:px-8 text-center overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section badge */}
        <div className="inline-block mb-4 px-4 py-1.5 bg-rose-100 rounded-full">
          <span className="text-rose-600 text-sm font-medium">✨ Notre Histoire</span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent mb-6 md:mb-8">À Propos de Nous</h2>
        
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl shadow-rose-100/50 border border-rose-100">
          <p className="text-base sm:text-lg text-gray-700 mb-4 md:mb-6 leading-relaxed">
            <span className="text-rose-500 font-semibold">Beauté Divine</span> est votre destination de confiance pour tous vos besoins en esthétique et bien-être. 
            Avec plus de <span className="text-rose-500 font-semibold">10 ans d'expérience</span>, notre équipe de professionnels qualifiés s'engage à vous offrir 
            des services de qualité supérieure dans une atmosphère relaxante et accueillante.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Nous utilisons uniquement des <span className="text-rose-500 font-semibold">produits haut de gamme</span> et des techniques modernes pour garantir 
            votre satisfaction totale.
          </p>
        </div>
        
        {/* Stats or highlights */}
        <div className="grid grid-cols-3 gap-4 mt-8 md:mt-10">
          <div className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-bold text-rose-500">10+</div>
            <div className="text-xs sm:text-sm text-gray-600">Ans d'expérience</div>
          </div>
          <div className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-bold text-rose-500">1000+</div>
            <div className="text-xs sm:text-sm text-gray-600">Clients satisfaits</div>
          </div>
          <div className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-bold text-rose-500">100%</div>
            <div className="text-xs sm:text-sm text-gray-600">Produits premium</div>
          </div>
        </div>
      </div>
    </section>
  );
}