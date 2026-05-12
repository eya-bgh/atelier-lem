import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Testimonials from '../components/Testimonials'
import MarqueeLogo from '../components/MarqueeLogo'
import { useCart } from '../contexts/CartContext' // ← AJOUT OBLIGATOIRE

const Home = () => {
  const { addToCart } = useCart() // ← AJOUT OBLIGATOIRE
  const [content, setContent] = useState({
    mainImage: '',
    mainTitle: "Bienvenue chez L'atelier LEM",
    mainSubtitle: 'Des créations textiles éco-responsables, faites main avec amour',
    aboutText: ''
  })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [products, setProducts] = useState([])

  const slides = [
    {
      pretitle: "Artisanat Tunisien",
      title: content.mainTitle,
      subtitle: content.mainSubtitle,
      cta: "Découvrir nos créations",
      link: "/shop",
      image: content.mainImage
    },
    {
      pretitle: "Personnalisation",
      title: "Créez votre pièce unique",
      subtitle: "Tote bags, bourses, trousses... Donnez vie à vos idées",
      cta: "Demander un devis",
      link: "/quote",
      image: content.mainImage
    },
    {
      pretitle: "100% Fait main",
      title: "Savoir-faire tunisien",
      subtitle: "Qualité et authenticité à chaque pièce",
      cta: "Nous contacter",
      link: "/contact",
      image: content.mainImage
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  useEffect(() => {
    axios.get('http://localhost:5000/api/home')
      .then(res => setContent(res.data))
      .catch(err => console.error(err))
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    slides[0].title = content.mainTitle
    slides[0].subtitle = content.mainSubtitle
  }, [content])

  const goToSlide = (index) => setCurrentSlide(index)
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-[700px] md:h-[700px] overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === idx ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: slide.image && slide.image !== '' 
                ? `url(${slide.image})` 
                : 'url(https://images.unsplash.com/photo-1611486212557-88f5a9b8f0be?w=1600)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 50%',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-md text-white">
              <div className="flex gap-2 mb-6">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`h-0.5 rounded-full transition-all duration-300 ${
                      currentSlide === idx ? 'w-8 bg-rouille' : 'w-4 bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <div key={currentSlide} className="transition-all duration-500 animate-fade-in-up">
                <span className="text-sm uppercase tracking-wider text-rouille-light mb-3 block">
                  {slides[currentSlide].pretitle}
                </span>
                <h1 className="text-4xl md:text-6xl font-light mb-5 leading-tight">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-base md:text-lg text-gray-200 mb-8 max-w-lg leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
                <Link 
                  to={slides[currentSlide].link} 
                  className="inline-block bg-rouille hover:bg-rouille/80 text-white px-8 py-3 rounded-full font-medium transition duration-300"
                >
                  {slides[currentSlide].cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 opacity-0 hover:opacity-100 focus:opacity-100">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 opacity-0 hover:opacity-100 focus:opacity-100">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* SECTION PRODUITS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-rouille text-[10px] uppercase tracking-[0.3em] font-light">Collection</span>
            <h2 className="text-2xl md:text-3xl font-light text-gray-900 mt-2">Nos essentiels</h2>
            <div className="w-10 h-px bg-rouille/40 mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {products.slice(0, 4).map((product, idx) => (
              <div key={product._id} className="group">
                <div className="relative bg-gray-50 aspect-square overflow-hidden mb-3 rounded-xl">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {idx === 0 && (
                    <div className="absolute top-2 left-2 bg-rouille text-white px-1.5 py-0.5 rounded-full">
                      <span className="text-[8px] uppercase tracking-wider font-light">New</span>
                    </div>
                  )}
                </div>
                
                <h3 className="text-xs font-light text-gray-700 text-center">{product.name}</h3>
                <p className="text-rouille text-sm text-center mt-0.5 font-medium">{product.price} DT</p>
                
                <button 
                  onClick={() => {
                    addToCart(product)
                    const btn = document.getElementById(`btn-${product._id}`)
                    if (btn) {
                      btn.textContent = '✓ Ajouté !'
                      setTimeout(() => {
                        btn.textContent = '+ Ajouter au panier'
                      }, 1500)
                    }
                  }}
                  id={`btn-${product._id}`}
                  className="w-full mt-3 py-2 text-xs font-medium uppercase tracking-wide text-white bg-rouille hover:bg-rouille/80 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  + Ajouter au panier
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              to="/shop"
              onClick={() => window.scrollTo(0, 0)} 
              className="inline-flex items-center gap-2 text-rouille hover:text-rouille/80 transition-all duration-300 text-xs uppercase tracking-wider font-medium group/link"
            >
              Explorer toute la collection
              <svg className="w-3 h-3 group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION VALEURS */}
      <section className="py-24 bg-rouille/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-rouille text-xs uppercase tracking-[0.2em] font-light">Savoir-faire</span>
            <h2 className="text-3xl font-light text-gray-900 mt-2">L'excellence à chaque étape</h2>
            <div className="w-10 h-px bg-rouille/40 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 rounded-full bg-rouille/5 scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"></div>
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-white shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <svg className="w-9 h-9 text-rouille group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-light text-gray-800 mb-2">Fait main</h3>
              <div className="w-8 h-px bg-rouille/30 mx-auto my-3 group-hover:w-12 transition-all duration-300"></div>
              <p className="text-gray-400 text-sm font-light leading-relaxed px-4">
                Chaque pièce est confectionnée avec soin dans notre atelier tunisien
              </p>
            </div>

            <div className="group text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 rounded-full bg-rouille/5 scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"></div>
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-white shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <svg className="w-9 h-9 text-rouille group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-light text-gray-800 mb-2">Éco-responsable</h3>
              <div className="w-8 h-px bg-rouille/30 mx-auto my-3 group-hover:w-12 transition-all duration-300"></div>
              <p className="text-gray-400 text-sm font-light leading-relaxed px-4">
                Matériaux naturels et durables pour protéger notre planète
              </p>
            </div>

            <div className="group text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 rounded-full bg-rouille/5 scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"></div>
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-white shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <svg className="w-9 h-9 text-rouille group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-light text-gray-800 mb-2">Personnalisable</h3>
              <div className="w-8 h-px bg-rouille/30 mx-auto my-3 group-hover:w-12 transition-all duration-300"></div>
              <p className="text-gray-400 text-sm font-light leading-relaxed px-4">
                Créez des pièces uniques à votre image, selon vos envies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ABOUT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 md:order-1">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full border border-rouille/10 rounded-2xl"></div>
                <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-[4/3]">
                  <img 
                    src="/images/about.png"
                    alt="Atelier LEM"
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800"
                    }}
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-rouille text-white px-4 py-2 rounded-lg shadow-lg">
                  <span className="text-sm font-light">Depuis 2022</span>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <span className="text-rouille text-xs uppercase tracking-[0.2em] font-light">Notre histoire</span>
              <h2 className="text-3xl md:text-4xl font-light text-gray-900 mt-3 mb-5">L'atelier LEM</h2>
              <div className="w-12 h-px bg-rouille/40 mb-6"></div>
              <p className="text-gray-500 leading-relaxed text-base font-light mb-6">
                {content.aboutText || "L'atelier LEM est une entreprise artisanale tunisienne créée par des jeunes, spécialisée dans la création de produits textiles éco-responsables. Nous proposons des bourses en tissu, tote bags personnalisables, trousses, scrunchies et bien plus encore. Chaque pièce est confectionnée avec soin et attention aux détails, en utilisant des matériaux naturels et durables."}
              </p>
              
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-2xl font-light text-rouille">750+</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Clients</div>
                </div>
                <div className="w-px h-8 bg-gray-100"></div>
                <div>
                  <div className="text-2xl font-light text-rouille">100%</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Fait main</div>
                </div>
                <div className="w-px h-8 bg-gray-100"></div>
                <div>
                  <div className="text-2xl font-light text-rouille">🇹🇳</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">Tunisien</div>
                </div>
              </div>
              
              <Link to="/contact" className="inline-flex items-center gap-2 mt-8 text-rouille/70 hover:text-rouille transition text-sm uppercase tracking-wide font-light">
                En savoir plus
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BANDE DÉROULANTE */}
      <MarqueeLogo />

      {/* SECTION PERSONNALISATION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-rouille text-[10px] uppercase tracking-[0.3em] font-light">Personnalisation</span>
            <h2 className="text-3xl font-light text-gray-900 mt-2">Créez votre pièce unique</h2>
            <div className="w-10 h-px bg-rouille/40 mx-auto mt-4"></div>
            <p className="text-gray-400 text-sm mt-4 max-w-md mx-auto font-light">
              De la matière à la couleur, donnez vie à vos idées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-6 rounded-2xl bg-rouille/5 hover:bg-rouille/10 transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition duration-300">
                <svg className="w-8 h-8 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Matières naturelles</h3>
              <p className="text-gray-400 text-sm font-light">
                Coton biologique, lin, chanvre... Choisissez la matière qui vous ressemble
              </p>
            </div>

            <div className="group text-center p-6 rounded-2xl bg-rouille/5 hover:bg-rouille/10 transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition duration-300">
                <svg className="w-8 h-8 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Palette sur mesure</h3>
              <p className="text-gray-400 text-sm font-light">
                Beige, noir, vert olive... ou votre couleur personnalisée
              </p>
            </div>

            <div className="group text-center p-6 rounded-2xl bg-rouille/5 hover:bg-rouille/10 transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition duration-300">
                <svg className="w-8 h-8 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Logo personnalisé</h3>
              <p className="text-gray-400 text-sm font-light">
                Imprimez votre logo ou message sur vos produits
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/quote" 
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center gap-2 bg-rouille text-white px-8 py-3 rounded-full hover:bg-rouille/80 transition-all duration-300 text-sm uppercase tracking-wide font-light shadow-sm hover:shadow-md"
            >
              Commencer ma personnalisation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* AVIS CLIENTS */}
      <Testimonials />
    </div>
  )
}

export default Home