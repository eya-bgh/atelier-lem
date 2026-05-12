import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-white via-gray-50 to-white border-t border-gray-100 overflow-hidden">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-rouille/5 blur-[130px] opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-rouille/5 blur-[100px] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-4 pb-8 border-b border-gray-100">
          
          {/* Newsletter */}
          <div>
            <span className="text-rouille text-[10px] uppercase tracking-[0.4em] font-light">Newsletter</span>
            <h3 className="text-2xl font-light text-gray-900 mt-3 mb-3">
              Rejoignez notre <span className="text-rouille">univers créatif</span>
            </h3>
            <p className="text-gray-400 text-sm mb-5 max-w-sm">
              Offres privées, nouvelles collections & inspirations exclusives.
            </p>

            <form className="flex items-center bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:shadow-md transition">
              <input 
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 text-sm bg-transparent outline-none"
              />
              <button className="px-6 py-2 bg-rouille text-white text-sm rounded-full hover:bg-rouille/80 transition">
                S'abonner
              </button>
            </form>

            <p className="text-gray-300 text-[9px] mt-2">Pas de spam</p>
          </div>

          {/* Contact */}
          <div className="md:col-start-2 md:pl-48 flex flex-col h-full">
            <div>
              <span className="text-rouille text-[10px] uppercase tracking-[0.4em] font-light">Contact</span>

              <div className="mt-4 space-y-3">
                
                <a href="https://wa.me/21625727075" target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 text-gray-500 text-sm hover:text-rouille transition">
                  <span>+216 25 727 075 (WhatsApp)</span>
                </a>

                <a href="tel:+21627108558"
                  className="flex items-center gap-3 text-gray-500 text-sm hover:text-rouille transition">
                  <span>+216 27 108 558</span>
                </a>

                <a href="mailto:atelierlemm@gmail.com"
                  className="flex items-center gap-3 text-gray-500 text-sm hover:text-rouille transition">
                  <span>atelierlemm@gmail.com</span>
                </a>

              </div>
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* LOGO */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              
              {/* 👉 TON LOGO */}
              <img 
                src="/images/logo.png" 
                alt="L'atelier LEM" 
                className="h-10 w-auto object-contain"
              />

              <h2 className="text-xl font-light tracking-wide text-gray-900">
                L'atelier LEM
              </h2>
            </div>

            <p className="text-gray-400 text-sm max-w-sm">
              Chaque pièce raconte une histoire. Créations textiles uniques, pensées pour durer.
            </p>
          </div>

          {/* NAV */}
          <div className="md:col-span-3">
            <h4 className="text-gray-400 text-[10px] uppercase tracking-[0.3em] mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-500 text-sm hover:text-rouille transition">Accueil</Link></li>
              <li><Link to="/shop" className="text-gray-500 text-sm hover:text-rouille transition">Boutique</Link></li>
              <li><Link to="/quote" className="text-gray-500 text-sm hover:text-rouille transition">Devis</Link></li>
              <li><Link to="/contact" className="text-gray-500 text-sm hover:text-rouille transition">Contact</Link></li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="md:col-span-4 flex flex-col justify-between h-full">
            <div>
              <h4 className="text-gray-400 text-[10px] uppercase tracking-[0.3em] mb-4">Social</h4>

              <div className="flex gap-3">

                {/* Instagram - LIEN CORRIGÉ */}
                <a href="https://www.instagram.com/lem.tn/" target="_blank" rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.5h8.5A4.25 4.25 0 0120.5 7.75v8.5A4.25 4.25 0 0116.25 20.5h-8.5A4.25 4.25 0 013.5 16.25v-8.5A4.25 4.25 0 017.75 3.5zm9.25 1.75a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z"/>
                  </svg>
                </a>

                {/* Facebook - LIEN CORRIGÉ */}
                <a href="https://www.facebook.com/atelierdeconfectionlem?locale=fr_FR" target="_blank" rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7C18.3 21.1 22 17 22 12z"/>
                  </svg>
                </a>

                {/* TikTok - lien à ajouter si besoin */}
                <a href="https://tiktok.com" target="_blank" rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 2c.3 2.4 2.2 4.3 4.5 4.5v3.2c-1.7 0-3.3-.5-4.5-1.4v6.2c0 3.4-2.8 6.2-6.2 6.2S4 17.9 4 14.5s2.8-6.2 6.2-6.2c.3 0 .7 0 1 .1v3.3c-.3-.1-.7-.2-1-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V2h3.3z"/>
                  </svg>
                </a>

              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="text-center mt-4 pt-5 border-t border-gray-100">
          <p className="text-gray-300 text-xs">
            © {new Date().getFullYear()} L'atelier LEM — Tous droits réservés
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer