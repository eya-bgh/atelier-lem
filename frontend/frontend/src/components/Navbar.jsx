import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import CartDrawer from './CartDrawer'

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isAdminLoggedIn = () => {
    return !!localStorage.getItem('adminToken')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('adminToken', data.token)
        setIsLoginModalOpen(false)
        setLoginEmail('')
        setLoginPassword('')
        setShowPassword(false)
        navigate('/admin')
      } else {
        setLoginError(data.message || 'Email ou mot de passe incorrect')
      }
    } catch (error) {
      setLoginError('Erreur de connexion au serveur')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/')
  }

  const isTransparent = isHomePage && !isScrolled
  const navbarStyle = isTransparent
    ? 'bg-transparent text-white shadow-none'
    : 'bg-white text-gray-800 shadow-md'

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navbarStyle}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Logo à GAUCHE */}
            <Link to="/" className="flex items-center relative top-[12px]">
              <img 
                src="/images/logo_hor.png" 
                alt="L'atelier LEM" 
                className="h-32 w-auto"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              {/* Fallback texte si l'image ne charge pas */}
              <div className="hidden w-8 h-8 bg-rouille rounded-lg items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </Link>

            {/* Menu Desktop - CENTRE */}
            <div className="hidden md:flex items-center justify-center flex-1 gap-6">
              <Link to="/" className="text-sm uppercase tracking-wide hover:text-rouille transition">Accueil</Link>
              <Link to="/shop" className="text-sm uppercase tracking-wide hover:text-rouille transition">Boutique</Link>
              <Link to="/quote" className="text-sm uppercase tracking-wide hover:text-rouille transition">Devis</Link>
              <Link to="/contact" className="text-sm uppercase tracking-wide hover:text-rouille transition">Contact</Link>
              {isAdminLoggedIn() && (
                <Link to="/admin" className="text-sm uppercase tracking-wide hover:text-rouille transition">Admin</Link>
              )}
            </div>

            {/* Icônes à DROITE */}
            <div className="flex items-center gap-4">
              {!isAdminLoggedIn() ? (
                <button onClick={() => setIsLoginModalOpen(true)} className="p-2 hover:text-rouille transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              ) : (
                <button 
                  onClick={handleLogout} 
                  className="p-2 hover:text-red-500 transition group"
                  title="Déconnexion"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              )}
              
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 hover:text-rouille transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M12 15v6" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rouille text-white text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                    {totalItems}
                  </span>
                )}
              </button>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Menu mobile déroulant */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-3">
                <Link to="/" className="hover:text-rouille" onClick={() => setIsMenuOpen(false)}>Accueil</Link>
                <Link to="/shop" className="hover:text-rouille" onClick={() => setIsMenuOpen(false)}>Boutique</Link>
                <Link to="/quote" className="hover:text-rouille" onClick={() => setIsMenuOpen(false)}>Devis</Link>
                <Link to="/contact" className="hover:text-rouille" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                {isAdminLoggedIn() && (
                  <>
                    <Link to="/admin" className="hover:text-rouille" onClick={() => setIsMenuOpen(false)}>Admin</Link>
                    <button 
                      onClick={() => {
                        handleLogout()
                        setIsMenuOpen(false)
                      }} 
                      className="text-left text-red-500 hover:text-red-600 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Déconnexion
                    </button>
                  </>
                )}
                {!isAdminLoggedIn() && (
                  <button onClick={() => {
                    setIsLoginModalOpen(true)
                    setIsMenuOpen(false)
                  }} className="text-left hover:text-rouille">
                    Connexion
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Modal Login */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setIsLoginModalOpen(false)}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsLoginModalOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
            {/* Bouton fermeture */}
            <button 
              onClick={() => setIsLoginModalOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Logo dans le modal */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-rouille rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-light text-gray-800">Espace Admin</h2>
              <p className="text-gray-400 text-sm font-light mt-1">Connectez-vous pour accéder au panel</p>
            </div>

            {/* Formulaire de connexion */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">
                  Email
                </label>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-700 font-light focus:border-rouille/50 focus:outline-none focus:ring-1 focus:ring-rouille/30 transition"
                  placeholder="admin@atelierlemm.com"
                  autoComplete="email"
                />
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-700 font-light focus:border-rouille/50 focus:outline-none focus:ring-1 focus:ring-rouille/30 transition pr-11"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-rouille transition"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
                  {loginError}
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={loginLoading}
                className="w-full bg-rouille text-white py-3 rounded-xl font-light tracking-wide hover:bg-rouille/80 transition-all duration-300 hover:shadow-md active:scale-98 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loginLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Connexion...
                  </>
                ) : (
                  'Se connecter'
                )}
              </button>
            </form>

            {/* Informations par défaut (optionnel) */}
            <div className="mt-4 pt-4 border-t border-gray-100 text-center">
              <p className="text-gray-300 text-[10px]">
                Accès réservé aux administrateurs
              </p>
            </div>
          </div>
        </div>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}

export default Navbar