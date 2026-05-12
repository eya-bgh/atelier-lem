import { useEffect, useState } from 'react'
import axios from 'axios'

const Quote = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [uploading, setUploading] = useState(false)
  
  // États pour les options dynamiques
  const [productTypeOptions, setProductTypeOptions] = useState([])
  const [fabricColorOptions, setFabricColorOptions] = useState([])
  const [threadColorOptions, setThreadColorOptions] = useState([])
  const [zipColorOptions, setZipColorOptions] = useState([])  // 🔥 NOUVEAU
  
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: '',
    productType: '',
    productName: '',
    height: '',
    width: '',
    fabricColor: '',
    threadColor: '',
    zipColor: '',  // 🔥 NOUVEAU
    otherDetails: '',
    quantity: 1,
    logoUrl: ''
  })

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  // Charger les options depuis l'API
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/options')
        const options = res.data
        
        setProductTypeOptions(options.filter(opt => opt.category === 'productTypes'))
        setFabricColorOptions(options.filter(opt => opt.category === 'fabricColors'))
        setThreadColorOptions(options.filter(opt => opt.category === 'threadColors'))
        setZipColorOptions(options.filter(opt => opt.category === 'zipColors'))  // 🔥 NOUVEAU
      } catch (error) {
        console.error('Erreur chargement options:', error)
      }
    }
    fetchOptions()
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const measurements = formData.height && formData.width 
      ? `${formData.height} x ${formData.width} cm`
      : formData.height || formData.width || ''
    
    const quoteData = {
      ...formData,
      measurements: measurements
    }
    
    try {
      await axios.post('http://localhost:5000/api/quotes', quoteData)
      setSuccess(true)
      setFormData({
        clientName: '', clientEmail: '', clientPhone: '', clientAddress: '',
        productType: '', productName: '', height: '', width: '',
        fabricColor: '', threadColor: '', zipColor: '', otherDetails: '', quantity: 1, logoUrl: ''
      })
      setTimeout(() => setSuccess(false), 5000)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      alert('Erreur lors de l\'envoi du devis')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    const uploadFormData = new FormData()
    uploadFormData.append('image', file)

    try {
      const res = await axios.post('http://localhost:5000/api/upload', uploadFormData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setFormData(prev => ({ ...prev, logoUrl: res.data.url }))
    } catch (error) {
      alert('Erreur lors de l\'upload')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Header */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-rouille/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-rouille/3 blur-[100px] rounded-full"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative">
          <span className="text-rouille text-[11px] uppercase tracking-[0.4em] font-light mb-3 inline-block">Demande personnalisée</span>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 tracking-tight">
            Création <span className="text-rouille">sur mesure</span>
          </h1>
          <div className="w-16 h-px bg-rouille/30 mx-auto my-6"></div>
          <p className="text-gray-400 font-light max-w-md mx-auto text-sm">
            Racontez-nous votre projet, nous le réalisons avec passion et savoir-faire
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Message de succès */}
        {success && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-2xl text-center animate-slideDown">
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-green-700 font-light">Devis envoyé avec succès !</p>
                <p className="text-green-600 text-sm">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            </div>
          </div>
        )}

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Section 1 - Informations client */}
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-rouille/10 rounded-full flex items-center justify-center">
                <span className="text-rouille text-sm font-light">1</span>
              </div>
              <h2 className="text-xl font-light text-gray-800">Informations personnelles</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Nom complet <span className="text-rouille">*</span></label>
                <input type="text" name="clientName" required value={formData.clientName} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" placeholder="Votre nom" />
              </div>
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Email <span className="text-rouille">*</span></label>
                <input type="email" name="clientEmail" required value={formData.clientEmail} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" placeholder="votre@email.com" />
              </div>
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Téléphone <span className="text-rouille">*</span></label>
                <input type="tel" name="clientPhone" required value={formData.clientPhone} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" placeholder="+216 XX XXX XXX" />
              </div>
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Adresse <span className="text-rouille">*</span></label>
                <input type="text" name="clientAddress" required value={formData.clientAddress} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" placeholder="Votre adresse complète" />
              </div>
            </div>
          </div>

          {/* Section 2 - Détails du produit */}
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-rouille/10 rounded-full flex items-center justify-center">
                <span className="text-rouille text-sm font-light">2</span>
              </div>
              <h2 className="text-xl font-light text-gray-800">Détails de la création</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Type de produit */}
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Type de produit <span className="text-rouille">*</span></label>
                <select name="productType" required value={formData.productType} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none bg-white">
                  <option value="">Sélectionnez un type</option>
                  {productTypeOptions.map(option => (
                    <option key={option._id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Nom du produit (optionnel)</label>
                <input type="text" name="productName" value={formData.productName} onChange={handleChange} placeholder="Nom personnalisé" className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" />
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Quantité</label>
                <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="1" className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" />
              </div>
              
              {/* Couleur du tissu */}
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Couleur du tissu</label>
                <select name="fabricColor" value={formData.fabricColor} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none bg-white">
                  <option value="">Sélectionnez une couleur</option>
                  {fabricColorOptions.map(option => (
                    <option key={option._id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Couleur du fil */}
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Couleur du fil</label>
                <select name="threadColor" value={formData.threadColor} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none bg-white">
                  <option value="">Sélectionnez une couleur</option>
                  {threadColorOptions.map(option => (
                    <option key={option._id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 🔥 NOUVEAU : Couleur de la fermeture éclair */}
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Couleur de la fermeture éclair</label>
                <select name="zipColor" value={formData.zipColor} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none bg-white">
                  <option value="">Sélectionnez une couleur</option>
                  {zipColorOptions.map(option => (
                    <option key={option._id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Dimensions */}
              <div className="md:col-span-2">
                <label className="block text-gray-500 text-sm font-light mb-2">Dimensions (cm)</label>
                <div className="flex gap-3">
                  <input type="text" name="height" value={formData.height} onChange={handleChange} placeholder="Hauteur" className="flex-1 border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" />
                  <span className="text-gray-400 text-sm flex items-center">x</span>
                  <input type="text" name="width" value={formData.width} onChange={handleChange} placeholder="Largeur" className="flex-1 border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 - Logo et détails */}
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-rouille/10 rounded-full flex items-center justify-center">
                <span className="text-rouille text-sm font-light">3</span>
              </div>
              <h2 className="text-xl font-light text-gray-800">Personnalisation & détails</h2>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Logo / motif (PNG, JPG, SVG)</label>
                <div className="flex items-center gap-4">
                  <label className={`cursor-pointer px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-light transition hover:border-rouille/50 hover:text-rouille ${uploading ? 'opacity-50' : ''}`}>
                    {uploading ? 'Upload en cours...' : 'Choisir un fichier'}
// Dans Admin.jsx, remplace la partie upload par :

<input 
  type="file" 
  accept="image/*" 
  onChange={async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // 🔥 RÉCUPÉRER LE TOKEN CORRECTEMENT
    const token = localStorage.getItem('adminToken');
    
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`  // ← Vérifie que token n'est pas null
        }
      });
      setHomeContent({ ...homeContent, mainImage: res.data.url });
      alert('Image uploadée avec succès !');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Erreur lors de l\'upload: ' + (error.response?.data?.message || error.message));
    }
  }}
  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:border-rouille/50 focus:outline-none"
/>                  </label>
                  {formData.logoUrl && <span className="text-green-600 text-sm">✓ Logo uploadé</span>}
                </div>
              </div>
              
              <div>
                <label className="block text-gray-500 text-sm font-light mb-2">Autres détails / Instructions spéciales</label>
                <textarea name="otherDetails" rows="5" value={formData.otherDetails} onChange={handleChange} placeholder="Décrivez votre projet..." className="w-full border border-gray-200 rounded-xl p-3 focus:border-rouille/50 focus:outline-none resize-none"></textarea>
              </div>
            </div>
          </div>

          {/* Bouton d'envoi */}
          <div className="p-6 md:p-8 bg-gray-50">
            <button type="submit" disabled={loading} className="w-full bg-rouille text-white py-3.5 rounded-xl font-light tracking-wide hover:bg-rouille/80 transition-all duration-300 hover:shadow-md disabled:bg-gray-300 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Envoi en cours...
                </>
              ) : (
                'Envoyer la demande de devis'
              )}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown { animation: slideDown 0.4s ease-out forwards; }
      `}</style>
    </div>
  )
}

export default Quote