import { useCart } from '../contexts/CartContext'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()
  const [showCheckoutForm, setShowCheckoutForm] = useState(false)
  const [clientInfo, setClientInfo] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  
  const [errors, setErrors] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: '',
    acceptTerms: ''
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  useEffect(() => {
    if (!showCheckoutForm) {
      setAcceptTerms(false)
      setErrors({})
    }
  }, [showCheckoutForm])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setClientInfo({ ...clientInfo, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!clientInfo.clientName.trim()) {
      newErrors.clientName = 'Le nom complet est requis'
    } else if (clientInfo.clientName.length < 2) {
      newErrors.clientName = 'Le nom doit contenir au moins 2 caractères'
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!clientInfo.clientEmail.trim()) {
      newErrors.clientEmail = 'L\'email est requis'
    } else if (!emailRegex.test(clientInfo.clientEmail)) {
      newErrors.clientEmail = 'Email invalide (ex: nom@domaine.com)'
    }
    
    const phoneRegex = /^[0-9+\s\-]{8,15}$/
    if (!clientInfo.clientPhone.trim()) {
      newErrors.clientPhone = 'Le numéro de téléphone est requis'
    } else if (!phoneRegex.test(clientInfo.clientPhone.replace(/\s/g, ''))) {
      newErrors.clientPhone = 'Téléphone invalide (8-15 chiffres)'
    }
    
    if (!clientInfo.clientAddress.trim()) {
      newErrors.clientAddress = 'L\'adresse de livraison est requise'
    } else if (clientInfo.clientAddress.length < 5) {
      newErrors.clientAddress = 'Adresse trop courte'
    }
    
    if (!acceptTerms) {
      newErrors.acceptTerms = 'Vous devez accepter les conditions générales'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmitOrder = async () => {
    if (!validateForm()) {
      const firstError = document.querySelector('.border-red-500')
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }

    setIsSubmitting(true)

    try {
      if (cart.length === 0) {
        alert('Votre panier est vide')
        setIsSubmitting(false)
        return
      }

      // Utiliser 'products' pour correspondre au modèle MongoDB
      const products = cart.map(item => ({
        productId: item._id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity)
      }))

      console.log('🛒 Produits commandés:', products)

      const orderData = {
        clientName: clientInfo.clientName,
        clientEmail: clientInfo.clientEmail,
        clientPhone: clientInfo.clientPhone,
        clientAddress: clientInfo.clientAddress,
        products: products,
        total: Number(totalPrice),
        paymentMethod: 'cash_on_delivery',
        status: 'pending'
      }

      console.log('📦 Envoi de la commande:', JSON.stringify(orderData, null, 2))

      const response = await axios.post('http://localhost:5000/api/orders', orderData)

      if (response.status === 201) {
        alert(`✅ Commande validée !\n\nTotal: ${totalPrice} DT\nAdresse: ${clientInfo.clientAddress}\n\nMerci pour votre commande !`)
        clearCart()
        setShowCheckoutForm(false)
        setAcceptTerms(false)
        setClientInfo({ clientName: '', clientEmail: '', clientPhone: '', clientAddress: '' })
        setErrors({})
        onClose()
      }
    } catch (error) {
      console.error('❌ Erreur:', error)
      alert('Erreur lors de la validation de la commande: ' + (error.response?.data?.message || error.message))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300" 
        onClick={onClose} 
      />
      
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-out animate-slideIn">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-rouille rounded-full"></div>
              <h2 className="text-xl font-light text-gray-800 tracking-wide">
                {showCheckoutForm ? 'Validation de commande' : 'Mon Panier'}
              </h2>
            </div>
            <button 
              onClick={() => {
                setShowCheckoutForm(false)
                onClose()
              }} 
              className="text-gray-400 hover:text-rouille transition-all duration-300 hover:rotate-90"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Contenu */}
          <div className="flex-1 overflow-y-auto p-5">
            {cart.length === 0 && !showCheckoutForm ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-20 h-20 mb-6 rounded-full bg-gray-50 flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M12 15v6" />
                  </svg>
                </div>
                <p className="text-gray-400 font-light">Votre panier est vide</p>
                <Link 
                  to="/shop"
                  onClick={() => {
                    onClose()
                    window.scrollTo(0, 0)
                  }}
                  className="mt-4 text-rouille text-sm font-light hover:underline inline-block"
                >
                  Découvrir nos créations
                </Link>
              </div>
            ) : showCheckoutForm ? (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <p className="text-gray-500 text-sm font-light">Veuillez renseigner vos coordonnées</p>
                </div>
                
                <div>
                  <label className="block text-gray-600 text-sm font-light mb-1">Nom complet *</label>
                  <input
                    type="text"
                    name="clientName"
                    value={clientInfo.clientName}
                    onChange={handleInputChange}
                    className={`w-full border ${errors.clientName ? 'border-red-400' : 'border-gray-200'} rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none`}
                    placeholder="Votre nom et prénom"
                  />
                  {errors.clientName && <p className="text-red-400 text-xs mt-1">{errors.clientName}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-600 text-sm font-light mb-1">Email *</label>
                  <input
                    type="email"
                    name="clientEmail"
                    value={clientInfo.clientEmail}
                    onChange={handleInputChange}
                    className={`w-full border ${errors.clientEmail ? 'border-red-400' : 'border-gray-200'} rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none`}
                    placeholder="exemple@email.com"
                  />
                  {errors.clientEmail && <p className="text-red-400 text-xs mt-1">{errors.clientEmail}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-600 text-sm font-light mb-1">Téléphone *</label>
                  <input
                    type="tel"
                    name="clientPhone"
                    value={clientInfo.clientPhone}
                    onChange={handleInputChange}
                    className={`w-full border ${errors.clientPhone ? 'border-red-400' : 'border-gray-200'} rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none`}
                    placeholder="+216 XX XXX XXX"
                  />
                  {errors.clientPhone && <p className="text-red-400 text-xs mt-1">{errors.clientPhone}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-600 text-sm font-light mb-1">Adresse de livraison *</label>
                  <textarea
                    name="clientAddress"
                    value={clientInfo.clientAddress}
                    onChange={handleInputChange}
                    rows="2"
                    className={`w-full border ${errors.clientAddress ? 'border-red-400' : 'border-gray-200'} rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none`}
                    placeholder="Votre adresse complète"
                  />
                  {errors.clientAddress && <p className="text-red-400 text-xs mt-1">{errors.clientAddress}</p>}
                </div>
                
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    checked={acceptTerms}
                    onChange={(e) => {
                      setAcceptTerms(e.target.checked)
                      if (errors.acceptTerms) setErrors({ ...errors, acceptTerms: '' })
                    }}
                    className="w-4 h-4 rounded border-gray-300 text-rouille focus:ring-rouille"
                  />
                  <label htmlFor="acceptTerms" className="text-gray-500 text-xs font-light">
                    J'accepte les conditions générales de vente
                  </label>
                </div>
                {errors.acceptTerms && <p className="text-red-400 text-xs">{errors.acceptTerms}</p>}
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item._id} className="flex gap-4 p-3 bg-gray-50 rounded-xl animate-fadeIn">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-light text-gray-800">{item.name}</h3>
                      <p className="text-rouille text-sm mt-1">{item.price} DT</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-rouille/20 text-gray-600 hover:text-rouille transition"
                          >
                            -
                          </button>
                          <span className="text-sm text-gray-600 w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-rouille/20 text-gray-600 hover:text-rouille transition"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-gray-400 hover:text-red-500 transition text-xs"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-light text-gray-800">{item.price * item.quantity} DT</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer - Panier */}
          {cart.length > 0 && !showCheckoutForm && (
            <div className="border-t border-gray-100 p-5 bg-gray-50/50">
              <div className="flex justify-between mb-4 pb-3 border-b border-gray-100">
                <span className="text-gray-600 font-light">Total</span>
                <span className="text-2xl font-light text-rouille">{totalPrice} DT</span>
              </div>
              <button
                onClick={() => setShowCheckoutForm(true)}
                className="w-full bg-rouille text-white py-3 rounded-xl font-light tracking-wide hover:bg-rouille/80 transition-all duration-300 shadow-sm hover:shadow-md active:scale-98"
              >
                Valider la commande
              </button>
              <p className="text-center text-gray-300 text-[10px] mt-3">
                Paiement à la livraison
              </p>
            </div>
          )}

          {/* Footer - Validation */}
          {cart.length > 0 && showCheckoutForm && (
            <div className="border-t border-gray-100 p-5 bg-gray-50/50">
              <div className="flex justify-between mb-4">
                <span className="text-gray-600 font-light">Total à payer</span>
                <span className="text-xl font-light text-rouille">{totalPrice} DT</span>
              </div>
              <button
                onClick={handleSubmitOrder}
                disabled={isSubmitting}
                className="w-full bg-rouille text-white py-3 rounded-xl font-light tracking-wide hover:bg-rouille/80 transition-all duration-300 disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Traitement...
                  </>
                ) : (
                  'Confirmer la commande'
                )}
              </button>
              <button
                onClick={() => setShowCheckoutForm(false)}
                className="w-full mt-2 text-gray-400 text-sm font-light hover:text-gray-600 transition"
              >
                ← Retour au panier
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .active\\:scale-98:active {
          transform: scale(0.98);
        }
      `}</style>
    </>
  )
}

export default CartDrawer