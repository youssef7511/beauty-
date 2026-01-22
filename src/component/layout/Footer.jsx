export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-16">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          
          {/* Column 1: About & Social */}
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-300 bg-clip-text text-transparent mb-4">Beauté Divine</h3>
            <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
              Votre destination de confiance pour l'esthétique et le bien-être à Tunis.
            </p>
            {/* Social Media Links */}
            <div className="flex justify-center md:justify-start gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a6 6 0 00-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-700 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/30">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M16 11.37A4 4 0 1112.63 8A4 4 0 0116 11.37Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-700 hover:bg-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
              </a>
              <a href="https://wa.me/21626595445" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 bg-gray-700 hover:bg-green-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/30">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center justify-center md:justify-start gap-2">
              <span className="text-rose-400">📍</span> Contact & Horaires
            </h3>
            <div className="space-y-3 text-gray-300 text-sm sm:text-base">
              <p className="flex items-center justify-center md:justify-start gap-2 hover:text-rose-300 transition-colors">
                <span>📍</span> Avenue Habib Bourguiba, Tunis
              </p>
              <a href="tel:+21626595445" className="flex items-center justify-center md:justify-start gap-2 hover:text-rose-300 transition-colors">
                <span>📞</span> +216 26 595 445
              </a>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span>🕐</span> Lun - Sam: 9h - 19h
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span>🚫</span> Dimanche: Fermé
              </p>
            </div>
          </div>

          {/* Column 3: Map */}
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center justify-center md:justify-start gap-2">
              <span className="text-rose-400">🗺️</span> Notre Emplacement
            </h3>
            <div className="rounded-xl overflow-hidden shadow-2xl ring-2 ring-rose-500/20 hover:ring-rose-500/40 transition-all duration-300">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.8542261774085!2d10.1657!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0xd671924e714a0275!2sAvenue%20Habib%20Bourguiba%2C%20Tunis!5e0!3m2!1sfr!2stn!4v1705936800000!5m2!1sfr!2stn"
                width="100%" 
                height="180" 
                style={{border: 0}}
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Notre emplacement"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
            <p className="text-gray-400 text-xs sm:text-sm">
              &copy; 2026 Beauté Divine. Tous droits réservés.
            </p>
            <p className="text-gray-500 text-xs">
              Fait avec <span className="text-rose-400">❤️</span> en Tunisie
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}