import { useState, useEffect } from 'react'
import axios from 'axios'

const MessagesAdmin = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  const token = localStorage.getItem('adminToken')
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  })

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const res = await api.get('/contact')
      setMessages(res.data)
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id) => {
    try {
      await api.put(`/contact/${id}/read`)
      fetchMessages()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const deleteMessage = async (id) => {
    if (confirm('Supprimer ce message ?')) {
      try {
        await api.delete(`/contact/${id}`)
        fetchMessages()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const getStatusBadge = (status) => {
    if (status === 'unread') {
      return <span className="px-2 py-0.5 bg-rouille/20 text-rouille text-xs rounded-full">Non lu</span>
    }
    return <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Lu</span>
  }

  const filteredMessages = filter === 'all' 
    ? messages 
    : messages.filter(m => m.status === filter)

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-2 border-rouille/20 border-t-rouille rounded-full animate-spin mx-auto"></div>
        <p className="text-gray-400 text-sm mt-4">Chargement des messages...</p>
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
          Tous ({messages.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'unread' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Non lus ({messages.filter(m => m.status === 'unread').length})
        </button>
        <button
          onClick={() => setFilter('read')}
          className={`px-4 py-2 rounded-full text-sm transition ${
            filter === 'read' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Lus ({messages.filter(m => m.status === 'read').length})
        </button>
      </div>

      {filteredMessages.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-400 font-light">Aucun message</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map(message => (
            <div key={message._id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition ${
              message.status === 'unread' ? 'border-l-4 border-l-rouille' : 'border-gray-100'
            }`}>
              <div className="p-6">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-lg font-light text-gray-800">{message.name}</h3>
                      {getStatusBadge(message.status)}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                      <span>{message.email}</span>
                      <span>•</span>
                      <span>{message.phone}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {message.status === 'unread' && (
                      <button
                        onClick={() => markAsRead(message._id)}
                        className="px-3 py-1.5 bg-rouille text-white text-sm rounded-full hover:bg-rouille/80 transition"
                      >
                        Marquer comme lu
                      </button>
                    )}
                    <button
                      onClick={() => deleteMessage(message._id)}
                      className="px-3 py-1.5 bg-gray-200 text-gray-600 text-sm rounded-full hover:bg-red-500 hover:text-white transition"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
                
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-gray-700 text-sm leading-relaxed">{message.message}</p>
                  <p className="text-xs text-gray-400 mt-3">
                    Reçu le: {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MessagesAdmin