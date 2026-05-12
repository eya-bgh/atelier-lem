import { useState, useEffect } from 'react'
import axios from 'axios'

const OrdersAdmin = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  const token = localStorage.getItem('adminToken')
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  })

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders')
      setOrders(res.data)
    } catch (error) {
      console.error('Erreur lors du chargement des commandes', error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}`, { status })
      fetchOrders()
    } catch (error) {
      alert('Erreur lors de la mise à jour')
    }
  }

  const deleteOrder = async (orderId) => {
    if (confirm('Supprimer cette commande ?')) {
      try {
        await api.delete(`/orders/${orderId}`)
        fetchOrders()
      } catch (error) {
        alert('Erreur lors de la suppression')
      }
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusText = (status) => {
    const texts = {
      pending: 'En attente',
      processing: 'En traitement',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée'
    }
    return texts[status] || status
  }

  // Fonction pour obtenir les produits d'une commande
  const getOrderItems = (order) => {
    // Priorité à 'products' (format du modèle MongoDB)
    if (order.products && order.products.length > 0) {
      return order.products
    }
    // Fallback pour 'items' (ancien format)
    if (order.items && order.items.length > 0) {
      return order.items
    }
    return []
  }

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter)

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-2 border-rouille/20 border-t-rouille rounded-full animate-spin mx-auto"></div>
        <p className="text-gray-400 text-sm mt-4">Chargement des commandes...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Filtres */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'all' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Toutes ({orders.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'pending' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          En attente ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('processing')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'processing' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          En traitement ({orders.filter(o => o.status === 'processing').length})
        </button>
        <button
          onClick={() => setFilter('shipped')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'shipped' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Expédiées ({orders.filter(o => o.status === 'shipped').length})
        </button>
        <button
          onClick={() => setFilter('delivered')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'delivered' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Livrées ({orders.filter(o => o.status === 'delivered').length})
        </button>
        <button
          onClick={() => setFilter('cancelled')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'cancelled' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Annulées ({orders.filter(o => o.status === 'cancelled').length})
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <p className="text-gray-400 font-light">Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Version Desktop - Tableau */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">N° Commande</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Produits</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th className="text-left p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="text-center p-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map(order => {
                  const items = getOrderItems(order)
                  return (
                    <tr key={order._id} className="hover:bg-gray-50 transition">
                      <td className="p-4">
                        <span className="text-sm font-mono text-gray-600">#{order._id.slice(-8)}</span>
                      </td>
                      <td className="p-4">
                        <div className="text-sm font-medium text-gray-800">{order.clientName}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-gray-500">{order.clientEmail}</div>
                        <div className="text-xs text-gray-400">{order.clientPhone}</div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          {items.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="text-sm text-gray-600">
                              {item.name} x{item.quantity}
                            </div>
                          ))}
                          {items.length > 2 && (
                            <div className="text-xs text-rouille cursor-pointer hover:underline" onClick={() => { setSelectedOrder(order); setShowDetailsModal(true) }}>
                              +{items.length - 2} autres
                            </div>
                          )}
                          {items.length === 0 && (
                            <div className="text-sm text-gray-400 italic">Aucun détail</div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm font-semibold text-rouille">{order.total} DT</div>
                      </td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                          className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-rouille cursor-pointer ${getStatusColor(order.status)}`}
                        >
                          <option value="pending">En attente</option>
                          <option value="processing">En traitement</option>
                          <option value="shipped">Expédiée</option>
                          <option value="delivered">Livrée</option>
                          <option value="cancelled">Annulée</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => { setSelectedOrder(order); setShowDetailsModal(true) }}
                          className="text-gray-400 hover:text-rouille transition mx-1"
                          title="Voir détails"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => deleteOrder(order._id)}
                          className="text-gray-400 hover:text-red-500 transition mx-1"
                          title="Supprimer"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Version Mobile - Cartes */}
          <div className="lg:hidden divide-y divide-gray-100">
            {filteredOrders.map(order => {
              const items = getOrderItems(order)
              return (
                <div key={order._id} className="p-4 hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-sm font-mono text-gray-600">#{order._id.slice(-8)}</span>
                      <div className="text-sm font-medium text-gray-800 mt-1">{order.clientName}</div>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-rouille cursor-pointer ${getStatusColor(order.status)}`}
                    >
                      <option value="pending">En attente</option>
                      <option value="processing">En traitement</option>
                      <option value="shipped">Expédiée</option>
                      <option value="delivered">Livrée</option>
                      <option value="cancelled">Annulée</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Contact:</span>
                      <span className="text-gray-700">{order.clientEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tél:</span>
                      <span className="text-gray-700">{order.clientPhone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Total:</span>
                      <span className="text-rouille font-semibold">{order.total} DT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span className="text-gray-500 text-xs">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => { setSelectedOrder(order); setShowDetailsModal(true) }}
                      className="flex-1 bg-gray-100 text-gray-600 py-1.5 rounded-lg text-sm hover:bg-rouille hover:text-white transition"
                    >
                      Voir détails
                    </button>
                    <button
                      onClick={() => deleteOrder(order._id)}
                      className="flex-1 bg-red-50 text-red-600 py-1.5 rounded-lg text-sm hover:bg-red-500 hover:text-white transition"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Modal Détails de la commande */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowDetailsModal(false)}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDetailsModal(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-light text-gray-800">Détails de la commande</h3>
                <p className="text-xs text-gray-400 font-mono">#{selectedOrder._id}</p>
              </div>
              <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Informations client */}
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Informations client
                </h4>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Nom:</span>
                    <span className="text-gray-800 text-sm font-medium">{selectedOrder.clientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Email:</span>
                    <span className="text-gray-800 text-sm">{selectedOrder.clientEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Téléphone:</span>
                    <span className="text-gray-800 text-sm">{selectedOrder.clientPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Adresse:</span>
                    <span className="text-gray-800 text-sm text-right">{selectedOrder.clientAddress}</span>
                  </div>
                </div>
              </div>

              {/* Produits commandés */}
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-rouille" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Produits commandés
                </h4>
                <div className="space-y-2">
                  {getOrderItems(selectedOrder).map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div>
                        <p className="text-gray-800 text-sm">{item.name}</p>
                        <p className="text-gray-400 text-xs">Quantité: {item.quantity}</p>
                      </div>
                      <p className="text-rouille font-medium">{item.price * item.quantity} DT</p>
                    </div>
                  ))}
                  {getOrderItems(selectedOrder).length === 0 && (
                    <p className="text-gray-400 text-sm italic">Aucun détail de produit disponible</p>
                  )}
                </div>
              </div>

              {/* Récapitulatif */}
              <div className="bg-rouille/5 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Sous-total:</span>
                  <span className="text-gray-800">{selectedOrder.total} DT</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Livraison:</span>
                  <span className="text-green-600">Gratuite</span>
                </div>
                <div className="border-t border-rouille/10 my-2 pt-2"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-800 font-medium">Total:</span>
                  <span className="text-rouille text-xl font-light">{selectedOrder.total} DT</span>
                </div>
              </div>

              {/* Statut et date */}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span>Statut:</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusText(selectedOrder.status)}
                  </span>
                </div>
                <div>
                  Commandée le: {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 p-5 flex gap-3">
              <select
                value={selectedOrder.status}
                onChange={(e) => {
                  updateOrderStatus(selectedOrder._id, e.target.value)
                  setShowDetailsModal(false)
                }}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm focus:border-rouille focus:outline-none"
              >
                <option value="pending">En attente</option>
                <option value="processing">En traitement</option>
                <option value="shipped">Expédiée</option>
                <option value="delivered">Livrée</option>
                <option value="cancelled">Annulée</option>
              </select>
              <button
                onClick={() => {
                  if (confirm('Supprimer cette commande ?')) {
                    deleteOrder(selectedOrder._id)
                    setShowDetailsModal(false)
                  }
                }}
                className="px-6 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default OrdersAdmin