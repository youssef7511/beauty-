export default function ContactCard({ icon, title, content, showButton }) {
  return (
    <div className="group bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-100 transition-all duration-300 text-center border border-gray-100 hover:border-rose-200 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-rose-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Floating icon */}
      <div className="relative z-10 text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">{icon}</div>
      
      <h3 className="relative z-10 text-lg sm:text-xl font-bold text-rose-500 mb-3">{title}</h3>
      <p className="relative z-10 text-sm sm:text-base text-gray-600 whitespace-pre-line leading-relaxed">{content}</p>
      
      {showButton && (
        <a 
          href="tel:+21626595445" 
          className="relative z-10 inline-flex items-center gap-2 mt-4 px-5 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full text-xs sm:text-sm font-bold hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-300/50 transition-all duration-300 group/btn"
        >
          <span className="group-hover/btn:animate-pulse">📞</span>
          Appeler maintenant
        </a>
      )}
      
      {/* Decorative corner accent */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-rose-200 to-pink-200 rounded-full opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
    </div>
  );
}