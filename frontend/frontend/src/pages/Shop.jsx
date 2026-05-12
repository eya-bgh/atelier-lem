import { useEffect, useState } from 'react'
import axios from 'axios'
import { useCart } from '../contexts/CartContext'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [sortBy, setSortBy] = useState('default')
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState(null)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setProducts(res.data)
        const cats = ['all', ...new Set(res.data.map(p => p.category))]
        setCategories(cats)
        // Définir le prix max dynamiquement
        const maxPrice = Math.max(...res.data.map(p => p.price), 1000)
        setPriceRange([0, maxPrice])
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  // Filtrage et tri
  let filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)
  
  filteredProducts = filteredProducts.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    setNotification(`${product.name} ajouté au panier`)
    setTimeout(() => setNotification(null), 2000)
  }

  // Skeleton loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="h-12 w-64 bg-gray-200 rounded mx-auto mb-8 animate-pulse"></div>
          <div className="flex justify-center gap-3 mb-12">
            {[1,2,3,4].map(i => <div key={i} className="h-10 w-24 bg-gray-200 rounded-full animate-pulse"></div>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-5">
                  <div className="h-4 w-20 bg-gray-200 rounded mb-2 animate-pulse"></div>
                  <div className="h-6 w-32 bg-gray-200 rounded mb-2 animate-pulse"></div>
                  <div className="h-4 w-full bg-gray-200 rounded mb-3 animate-pulse"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-6 w-16 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-9 w-28 bg-gray-200 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-slideUp">
          {notification}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-12 mb-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-3">
            Notre <span className="text-rouille">Collection</span>
          </h1>
          <div className="w-12 h-px bg-rouille/30 mx-auto"></div>
          <p className="text-gray-400 text-sm mt-4">{filteredProducts.length} pièces uniques</p>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <p className="text-xs text-gray-400">
          <span className="hover:text-rouille cursor-pointer">Accueil</span> / 
          <span className="text-rouille"> Boutique</span>
        </p>
      </div>

      {/* Bouton filtres mobile */}
      <div className="lg:hidden max-w-7xl mx-auto px-6 mb-6">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="w-full py-3 bg-white border border-gray-200 rounded-lg text-gray-700 text-sm font-light flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Filtres & Tri
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar filtres - Desktop */}
          <div className="hidden lg:block lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 sticky top-24 shadow-sm border border-gray-100">
              <h3 className="font-medium text-gray-900 mb-4 text-lg font-light">Filtres</h3>
              
              {/* Catégories */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-500 mb-3 font-light">Catégories</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="text-rouille focus:ring-rouille focus:ring-offset-0 w-3.5 h-3.5"
                      />
                      <span className="text-gray-600 text-sm group-hover:text-rouille transition">
                        {cat === 'all' ? 'Toutes les pièces' : cat}
                      </span>
                      {cat !== 'all' && (
                        <span className="text-xs text-gray-400 ml-auto">
                          ({products.filter(p => p.category === cat).length})
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Prix */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-500 mb-3 font-light">Prix maximum</h4>
                <div className="space-y-3">
                  <input 
                    type="range"
                    min="0"
                    max={Math.max(...products.map(p => p.price), 1000)}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-rouille"
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">0 DT</span>
                    <span className="text-rouille font-light">{priceRange[1]} DT</span>
                  </div>
                </div>
              </div>

              {/* Tri */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-500 mb-3 font-light">Trier par</h4>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full p-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 focus:border-rouille focus:outline-none"
                >
                  <option value="default">Par défaut</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                </select>
              </div>

              {/* Reset filtres */}
              <button 
                onClick={() => {
                  setSelectedCategory('all')
                  setPriceRange([0, Math.max(...products.map(p => p.price), 1000)])
                  setSortBy('default')
                }}
                className="w-full mt-4 py-2 text-xs text-gray-400 hover:text-rouille transition"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>

          {/* Mobile Filters Modal */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setMobileFiltersOpen(false)}>
              <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)}></div>
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-light">Filtres</h3>
                  <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                {/* Catégories mobile */}
                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 mb-3">Catégories</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat)
                          setMobileFiltersOpen(false)
                        }}
                        className={`px-4 py-2 text-sm rounded-full transition ${
                          selectedCategory === cat
                            ? 'bg-rouille text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {cat === 'all' ? 'Tous' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prix mobile */}
                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 mb-3">Prix max</h4>
                  <input 
                    type="range"
                    min="0"
                    max={Math.max(...products.map(p => p.price), 1000)}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm">0 DT</span>
                    <span className="text-sm text-rouille">{priceRange[1]} DT</span>
                  </div>
                </div>

                {/* Tri mobile */}
                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 mb-3">Trier par</h4>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full p-2.5 border border-gray-200 rounded-lg"
                  >
                    <option value="default">Par défaut</option>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                  </select>
                </div>

                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-3 bg-rouille text-white rounded-full font-light"
                >
                  Appliquer
                </button>
              </div>
            </div>
          )}

          {/* Grille produits */}
          <div className="flex-1">
            {/* Résultats count */}
            <div className="mb-6 text-right">
              <p className="text-sm text-gray-400">
                {filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <div 
                  key={product._id} 
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="relative overflow-hidden bg-gray-100 aspect-square">
                    {product.image ? (
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-rouille text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-light shadow-sm">
                      {product.category}
                    </span>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-light text-gray-900 mb-2 group-hover:text-rouille transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-400 text-sm font-light mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {product.colors && product.colors.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.colors.slice(0, 3).map(color => (
                          <span key={color} className="inline-flex items-center gap-1 text-[10px] text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-rouille/40"></span>
                            {color}
                          </span>
                        ))}
                        {product.colors.length > 3 && (
                          <span className="text-[10px] text-gray-400">+{product.colors.length - 3}</span>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <span className="text-2xl font-light text-rouille">{product.price}</span>
                        <span className="text-xs text-gray-400 ml-0.5">DT</span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="relative bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-light hover:bg-rouille transition-all duration-300 hover:shadow-md active:scale-95 flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message aucun produit */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p className="text-gray-400 font-light">Aucune pièce dans cette catégorie</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('all')
                    setPriceRange([0, Math.max(...products.map(p => p.price), 1000)])
                  }}
                  className="mt-4 text-rouille text-sm hover:underline"
                >
                  Voir toutes les pièces
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

export default Shop