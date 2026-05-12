import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import TestimonialsAdmin from '../components/TestimonialsAdmin'
import OrdersAdmin from '../components/OrdersAdmin'
import ProductForm from '../components/admin/ProductForm'
import OptionsAdminSimple from '../components/admin/OptionsAdminSimple'


const Admin = () => {
  const [activeTab, setActiveTab] = useState('orders')
  const [quotes, setQuotes] = useState({ pending: [], completed: [], cancelled: [] })
  const [products, setProducts] = useState([])
  const [homeContent, setHomeContent] = useState({})  
  const [loading, setLoading] = useState(true)
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const navigate = useNavigate()

  const token = localStorage.getItem('adminToken')
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  })

  useEffect(() => {
    if (!token) {
      // Rediriger vers la page d'accueil au lieu de /admin/login
      navigate('/')
      return
    }
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [quotesRes, productsRes, homeRes] = await Promise.all([
        api.get('/quotes'),
        api.get('/products'),
        api.get('/home')
      ])
      setQuotes(quotesRes.data)
      setProducts(productsRes.data)
      setHomeContent(homeRes.data)
    } catch (error) {
      if (error.response?.status === 401) {
        // Token invalide, rediriger vers l'accueil
        localStorage.removeItem('adminToken')
        navigate('/')
      }
    } finally {
      setLoading(false)
    }
  }

  const updateQuoteStatus = async (id, status) => {
    await api.put(`/quotes/${id}`, { status })
    fetchData()
  }

  const deleteQuote = async (id) => {
    if (confirm('Supprimer ce devis ?')) {
      await api.delete(`/quotes/${id}`)
      fetchData()
    }
  }

  const saveProduct = async (product) => {
    if (editingProduct) {
      await api.put(`/products/${editingProduct._id}`, product)
    } else {
      await api.post('/products', product)
    }
    fetchData()
    setShowProductForm(false)
    setEditingProduct(null)
  }

  const deleteProduct = async (id) => {
    if (confirm('Supprimer ce produit ?')) {
      await api.delete(`/products/${id}`)
      fetchData()
    }
  }

  const updateHomeContent = async () => {
    await api.put('/home', homeContent)
    alert('Contenu mis à jour')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-rouille/20 border-t-rouille rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 text-sm font-light mt-4">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-rouille rounded-full"></div>
            <h1 className="text-3xl font-light text-gray-800">Administration</h1>
          </div>
          <p className="text-gray-400 text-sm font-light ml-4">Gérez vos commandes, devis, produits et contenu</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex flex-wrap gap-1">
            <button 
              onClick={() => setActiveTab('orders')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'orders' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              📦 Commandes
            </button>
            <button 
              onClick={() => setActiveTab('pending')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'pending' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              📋 Devis à traiter ({quotes.pending.length})
            </button>
            <button 
              onClick={() => setActiveTab('completed')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'completed' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              ✅ Devis traités ({quotes.completed.length + quotes.cancelled.length})
            </button>
            <button 
              onClick={() => setActiveTab('products')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'products' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              🏷️ Produits ({products.length})
            </button>
            <button 
              onClick={() => setActiveTab('home')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'home' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              🏠 Page d'accueil
            </button>
            <button 
              onClick={() => setActiveTab('options')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'options' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              ⚙️ Options devis
            </button>
            <button 
              onClick={() => setActiveTab('testimonials')} 
              className={`px-5 py-2.5 text-sm font-light transition-all duration-300 rounded-t-lg ${
                activeTab === 'testimonials' ? 'bg-rouille text-white shadow-sm' : 'text-gray-500 hover:text-rouille hover:bg-gray-50'
              }`}
            >
              ⭐ Avis
            </button>
          </div>
        </div>

        {/* Commandes */}
        {activeTab === 'orders' && <OrdersAdmin />}
        

        {/* Devis en attente - reste identique */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {quotes.pending.map(quote => (
              <div key={quote._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                <div className="p-6">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-light text-gray-800">{quote.clientName}</h3>
                      <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                        <span>{quote.clientEmail}</span>
                        <span>•</span>
                        <span>{quote.clientPhone}</span>
                        <span>•</span>
                        <span>{quote.clientAddress}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => updateQuoteStatus(quote._id, 'completed')} 
                        className="px-4 py-1.5 bg-rouille text-white text-sm rounded-full hover:bg-rouille/80 transition"
                      >
                        ✓ Traiter
                      </button>
                      <button 
                        onClick={() => updateQuoteStatus(quote._id, 'cancelled')} 
                        className="px-4 py-1.5 bg-gray-400 text-white text-sm rounded-full hover:bg-gray-500 transition"
                      >
                        ✗ Annuler
                      </button>
                      <button 
                        onClick={() => deleteQuote(quote._id)} 
                        className="px-4 py-1.5 bg-gray-200 text-gray-600 text-sm rounded-full hover:bg-red-500 hover:text-white transition"
                      >
                        🗑 Supprimer
                      </button>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <p><span className="text-gray-400">Produit:</span> <span className="text-gray-700">{quote.productType} {quote.productName && `- ${quote.productName}`}</span></p>
                      <p><span className="text-gray-400">Quantité:</span> <span className="text-gray-700">{quote.quantity}</span></p>
                      {quote.measurements && <p><span className="text-gray-400">Mesures:</span> <span className="text-gray-700">{quote.measurements}</span></p>}
                      {quote.fabricColor && <p><span className="text-gray-400">Couleur tissu:</span> <span className="text-gray-700">{quote.fabricColor}</span></p>}
                      {quote.threadColor && <p><span className="text-gray-400">Couleur fil:</span> <span className="text-gray-700">{quote.threadColor}</span></p>}
                      {quote.otherDetails && <p className="col-span-2"><span className="text-gray-400">Détails:</span> <span className="text-gray-700">{quote.otherDetails}</span></p>}
                      {quote.logoUrl && <p><span className="text-gray-400">Logo:</span> <a href={quote.logoUrl} target="_blank" rel="noreferrer" className="text-rouille hover:underline">Voir le logo</a></p>}
                    </div>
                    <p className="text-xs text-gray-400 mt-3">Reçu le: {new Date(quote.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
            {quotes.pending.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-400 font-light">Aucun devis en attente</p>
              </div>
            )}
          </div>
        )}

        {/* Devis traités */}
        {activeTab === 'completed' && (
          <div className="space-y-4">
            {[...quotes.completed, ...quotes.cancelled].map(quote => (
              <div key={quote._id} className={`bg-white rounded-2xl shadow-sm border-l-4 overflow-hidden hover:shadow-md transition ${
                quote.status === 'cancelled' ? 'border-l-red-500' : 'border-l-green-500'
              }`}>
                <div className="p-6">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-light text-gray-800">{quote.clientName}</h3>
                      <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                        <span>{quote.clientEmail}</span>
                        <span>•</span>
                        <span>{quote.clientPhone}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteQuote(quote._id)} 
                      className="px-4 py-1.5 bg-gray-200 text-gray-600 text-sm rounded-full hover:bg-red-500 hover:text-white transition"
                    >
                      🗑 Supprimer
                    </button>
                  </div>
                  <div className="border-t border-gray-100 pt-4">
                    <p><span className="text-gray-400">Produit:</span> <span className="text-gray-700">{quote.productType}</span></p>
                    <p><span className="text-gray-400">Quantité:</span> <span className="text-gray-700">{quote.quantity}</span></p>
                    <p className="text-xs text-gray-400 mt-3">
                      {quote.status === 'completed' ? '✓ Traité le' : '✗ Annulé le'}: {new Date(quote.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {quotes.completed.length === 0 && quotes.cancelled.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-400 font-light">Aucun devis traité</p>
              </div>
            )}
          </div>
        )}

        {/* Products Management */}
        {activeTab === 'products' && (
          <div>
            <button 
              onClick={() => { setShowProductForm(true); setEditingProduct(null) }} 
              className="mb-6 bg-rouille text-white px-5 py-2.5 rounded-full text-sm font-light hover:bg-rouille/80 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
              Ajouter un produit
            </button>

            {showProductForm && (
              <ProductForm product={editingProduct} onSave={saveProduct} onCancel={() => { setShowProductForm(false); setEditingProduct(null) }} />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <div key={product._id} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden h-48 bg-gray-100">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-light text-gray-800 text-lg">{product.name}</h3>
                    <p className="text-rouille font-light text-xl mt-1">{product.price} DT</p>
                    <p className="text-xs text-gray-400 mt-1">{product.category}</p>
                    <div className="flex gap-2 mt-4">
                      <button 
                        onClick={() => { setEditingProduct(product); setShowProductForm(true) }} 
                        className="flex-1 bg-gray-800 text-white px-3 py-1.5 rounded-full text-sm hover:bg-rouille transition"
                      >
                        Modifier
                      </button>
                      <button 
                        onClick={() => deleteProduct(product._id)} 
                        className="flex-1 bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-sm hover:bg-red-500 hover:text-white transition"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Home Content Management */}
        {activeTab === 'home' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="space-y-5">
              <div>
                <label className="block text-gray-600 text-sm font-light mb-2">Image principale (Hero)</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    
                    const formData = new FormData();
                    formData.append('image', file);
                    
                    try {
                      const token = localStorage.getItem('adminToken');
                      const res = await axios.post('http://localhost:5000/api/upload', formData, {
                        headers: { 
                          'Content-Type': 'multipart/form-data',
                          'Authorization': `Bearer ${token}`
                        }
                      });
                      setHomeContent({ ...homeContent, mainImage: res.data.url });
                      alert('Image uploadée avec succès !');
                    } catch (error) {
                      alert('Erreur lors de l\'upload');
                    }
                  }}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:border-rouille/50 focus:outline-none"
                />
                {homeContent.mainImage && (
                  <div className="mt-3">
                    <img src={homeContent.mainImage} alt="Aperçu" className="h-32 object-cover rounded-xl" />
                    <button 
                      onClick={() => setHomeContent({ ...homeContent, mainImage: '' })}
                      className="text-red-500 text-xs mt-2 hover:underline"
                    >
                      Supprimer l'image
                    </button>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-2">Titre principal</label>
                <input 
                  type="text" 
                  value={homeContent.mainTitle || ''} 
                  onChange={e => setHomeContent({ ...homeContent, mainTitle: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-gray-700 font-light focus:border-rouille/50 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-2">Sous-titre</label>
                <input 
                  type="text" 
                  value={homeContent.mainSubtitle || ''} 
                  onChange={e => setHomeContent({ ...homeContent, mainSubtitle: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-gray-700 font-light focus:border-rouille/50 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-2">Texte "À propos"</label>
                <textarea 
                  rows="5" 
                  value={homeContent.aboutText || ''} 
                  onChange={e => setHomeContent({ ...homeContent, aboutText: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-gray-700 font-light focus:border-rouille/50 focus:outline-none resize-none"
                ></textarea>
              </div>
              
              <button 
                onClick={updateHomeContent} 
                className="bg-rouille text-white px-6 py-2.5 rounded-full text-sm font-light hover:bg-rouille/80 transition w-full md:w-auto"
              >
                Enregistrer les modifications
              </button>
            </div>
          </div>
        )}

        {activeTab === 'options' && <OptionsAdminSimple />}


        {/* Testimonials */}
        {activeTab === 'testimonials' && <TestimonialsAdmin />}
      </div>
    </div>
  )
}

export default Admin