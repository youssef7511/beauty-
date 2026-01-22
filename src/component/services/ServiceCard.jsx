export default function ServiceCard({ icon, title, description }) {
  return (
    <div className="group bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:-translate-y-3 hover:shadow-2xl hover:shadow-rose-200/50 transition-all duration-300 text-center border border-transparent hover:border-rose-200 relative overflow-hidden">
      {/* Decorative gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
      
      {/* Icon with animation */}
      <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
      
      {/* Title with gradient on hover */}
      <h3 className="text-lg sm:text-xl font-bold text-rose-500 mb-3 group-hover:bg-gradient-to-r group-hover:from-rose-500 group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">{title}</h3>
      
      <p className="text-sm sm:text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{description}</p>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-pink-400 to-rose-500 group-hover:w-3/4 transition-all duration-300 rounded-full"></div>
    </div>
  );
}