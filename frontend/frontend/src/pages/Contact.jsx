import { useState } from 'react'
import axios from 'axios'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await axios.post('http://localhost:5000/api/contact', formData)
      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSuccess(false), 5000)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      alert('Erreur lors de l\'envoi du message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Header */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-rouille/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rouille/3 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative">
          <span className="text-rouille text-[11px] uppercase tracking-[0.4em] font-light mb-3 inline-block">Prenez contact</span>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 tracking-tight">
            Parlons de votre <span className="text-rouille">projet</span>
          </h1>
          <div className="w-16 h-px bg-rouille/30 mx-auto my-6"></div>
          <p className="text-gray-400 font-light max-w-md mx-auto text-sm">
            Une question, une idée ? N'hésitez pas à nous écrire
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Message de succès */}
        {success && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-2xl text-center animate-slideDown">
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-green-700 font-light">Message envoyé avec succès !</p>
                <p className="text-green-600 text-sm">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Info - GAUCHE */}
          <div className="space-y-8">
            {/* Carte coordonnées */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-rouille text-[11px] uppercase tracking-[0.4em] font-light mb-4">Nos coordonnées</h2>
              <div className="space-y-6">
                {/* Téléphone */}
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-rouille/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-rouille/20 transition">
                    <svg className="w-5 h-5 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-light mb-1">Téléphone</p>
                    <div className="space-y-1">
                      <a href="tel:+21625727075" className="text-gray-500 hover:text-rouille transition text-sm block">+216 25 727 075</a>
                      <a href="tel:+21627108558" className="text-gray-500 hover:text-rouille transition text-sm block">+216 27 108 558</a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-rouille/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-rouille/20 transition">
                    <svg className="w-5 h-5 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-light mb-1">Email</p>
                    <a href="mailto:atelierlemm@gmail.com" className="text-gray-500 hover:text-rouille transition text-sm">atelierlemm@gmail.com</a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-rouille/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-rouille/20 transition">
                    <svg className="w-5 h-5 text-rouille" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.03 2.03c-5.52 0-10 4.48-10 10 0 2.05.63 4.07 1.78 5.74L1.5 21.5l4.23-1.29c1.64.99 3.55 1.52 5.5 1.52 5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18.5c-1.68 0-3.31-.46-4.72-1.33l-.33-.2-2.83.86.86-2.83-.21-.34c-.95-1.47-1.45-3.18-1.45-4.96 0-4.69 3.81-8.5 8.5-8.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-light mb-1">WhatsApp</p>
                    <a href="https://wa.me/21625727075" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-rouille transition text-sm">+216 25 727 075</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte horaires */}
            <div className="bg-rouille/5 rounded-2xl p-6 md:p-8 border border-rouille/10">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-5 h-5 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-gray-800 font-light">Horaires d'ouverture</h3>
              </div>
              <div className="space-y-2 text-gray-600 text-sm font-light">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>9h00 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span>10h00 - 16h00</span>
                </div>
                <div className="flex justify-between text-rouille">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
            </div>

            {/* Carte réseaux sociaux - MÊME ICÔNES QUE FOOTER */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h4 className="text-gray-400 text-[10px] uppercase tracking-[0.3em] mb-4">Social</h4>
              <div className="flex gap-3">
                {/* Instagram */}
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.5h8.5A4.25 4.25 0 0120.5 7.75v8.5A4.25 4.25 0 0116.25 20.5h-8.5A4.25 4.25 0 013.5 16.25v-8.5A4.25 4.25 0 017.75 3.5zm9.25 1.75a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z"/>
                  </svg>
                </a>

                {/* Facebook */}
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7C18.3 21.1 22 17 22 12z"/>
                  </svg>
                </a>

                {/* TikTok */}
                <a 
                  href="https://tiktok.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center border rounded-full text-gray-500 hover:text-rouille hover:border-rouille transition"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 2c.3 2.4 2.2 4.3 4.5 4.5v3.2c-1.7 0-3.3-.5-4.5-1.4v6.2c0 3.4-2.8 6.2-6.2 6.2S4 17.9 4 14.5s2.8-6.2 6.2-6.2c.3 0 .7 0 1 .1v3.3c-.3-.1-.7-.2-1-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V2h3.3z"/>
                  </svg>
                </a>
              </div>
              <p className="text-gray-400 text-[10px] mt-4">@atelierlemm</p>
            </div>
          </div>

          {/* Formulaire - DROITE */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-rouille text-[11px] uppercase tracking-[0.4em] font-light mb-4">Écrivez-nous</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">
                  Nom complet <span className="text-rouille">*</span>
                </label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={handleChange} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-700 font-light focus:border-rouille/50 focus:outline-none focus:ring-1 focus:ring-rouille/30 transition"
                  placeholder="Votre nom"
                />
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">
                  Email <span className="text-rouille">*</span>
                </label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  value={formData.email} 
                  onChange={handleChange} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-700 font-light focus:border-rouille/50 focus:outline-none focus:ring-1 focus:ring-rouille/30 transition"
                  placeholder="votre@email.com"
                />
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">
                  Message <span className="text-rouille">*</span>
                </label>
                <textarea 
                  name="message" 
                  rows="5" 
                  required 
                  value={formData.message} 
                  onChange={handleChange} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-700 font-light focus:border-rouille/50 focus:outline-none focus:ring-1 focus:ring-rouille/30 transition resize-none"
                  placeholder="Décrivez votre projet, votre question..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-rouille text-white py-3.5 rounded-xl font-light tracking-wide hover:bg-rouille/80 transition-all duration-300 hover:shadow-md active:scale-98 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Envoyer le message
                  </>
                )}
              </button>
              
              <p className="text-center text-gray-300 text-[10px] pt-2">
                Nous vous répondrons dans les meilleurs délais
              </p>
            </form>
          </div>
        </div>

        {/* Séparation élégante avant footer */}
        <div className="mt-20 pt-8 border-t border-gray-100">
          <div className="flex justify-center">
            <div className="w-12 h-px bg-rouille/30"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.4s ease-out forwards;
        }
        .active\\:scale-98:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  )
}

export default Contact