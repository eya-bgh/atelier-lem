import { useEffect, useState } from 'react'
import axios from 'axios'

const TestimonialsAdmin = () => {
  const [testimonials, setTestimonials] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    role: 'Client',
    content: '',
    rating: 5,
    isActive: true
  })
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  const token = localStorage.getItem('adminToken')
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  })

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    setLoading(true)
    try {
      const res = await api.get('/testimonials/admin')
      setTestimonials(res.data)
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/testimonials/${editing._id}`, formData)
      } else {
        await api.post('/testimonials', formData)
      }
      fetchTestimonials()
      setShowForm(false)
      setEditing(null)
      setFormData({ name: '', role: 'Client', content: '', rating: 5, isActive: true })
    } catch (error) {
      alert('Erreur lors de l\'enregistrement')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Supprimer ce témoignage ?')) {
      try {
        await api.delete(`/testimonials/${id}`)
        fetchTestimonials()
      } catch (error) {
        alert('Erreur lors de la suppression')
      }
    }
  }

  const handleEdit = (testimonial) => {
    setEditing(testimonial)
    setFormData(testimonial)
    setShowForm(true)
  }

  const toggleActive = async (id, currentStatus) => {
    try {
      await api.put(`/testimonials/${id}`, { isActive: !currentStatus })
      fetchTestimonials()
    } catch (error) {
      alert('Erreur lors de la modification')
    }
  }

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => filter === 'active' ? t.isActive : !t.isActive)

  const activeCount = testimonials.filter(t => t.isActive).length
  const inactiveCount = testimonials.filter(t => !t.isActive).length

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-rouille/20 border-t-rouille rounded-full animate-spin mx-auto"></div>
        <p className="text-gray-400 text-sm mt-3">Chargement des avis...</p>
      </div>
    )
  }

  return (
    <div>
      {/* En-tête et bouton */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-light text-gray-800">Gestion des avis</h2>
          <p className="text-gray-400 text-sm mt-1">
            {activeCount} avis actifs • {inactiveCount} en attente
          </p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setFormData({ name: '', role: 'Client', content: '', rating: 5, isActive: true }) }}
          className="bg-rouille text-white px-5 py-2.5 rounded-full text-sm font-light hover:bg-rouille/80 transition flex items-center gap-2 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
          </svg>
          Ajouter un avis
        </button>
      </div>

      {/* Filtres */}
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs transition ${
            filter === 'all' ? 'bg-rouille text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Tous ({testimonials.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-3 py-1.5 rounded-full text-xs transition ${
            filter === 'active' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Actifs ({activeCount})
        </button>
        <button
          onClick={() => setFilter('inactive')}
          className={`px-3 py-1.5 rounded-full text-xs transition ${
            filter === 'inactive' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          En attente ({inactiveCount})
        </button>
      </div>

      {/* Formulaire modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <h2 className="text-xl font-light text-gray-800">
                {editing ? 'Modifier' : 'Ajouter'} un avis
              </h2>
              <button onClick={() => { setShowForm(false); setEditing(null) }} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-gray-600 text-sm font-light mb-1">Nom du client *</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={e => setFormData({ ...formData, name: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none"
                  placeholder="Ex: Sarah M."
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-1">Rôle / Titre</label>
                <input 
                  type="text" 
                  value={formData.role} 
                  onChange={e => setFormData({ ...formData, role: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none"
                  placeholder="Ex: Cliente fidèle"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-1">Avis *</label>
                <textarea 
                  rows="4" 
                  required 
                  value={formData.content} 
                  onChange={e => setFormData({ ...formData, content: e.target.value })} 
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:border-rouille/50 focus:outline-none resize-none"
                  placeholder="Partagez l'expérience du client..."
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-light mb-2">Note</label>
                <div className="flex gap-2">
                  {[5,4,3,2,1].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: n })}
                      className="focus:outline-none"
                    >
                      <svg 
                        className={`w-7 h-7 ${n <= formData.rating ? 'text-rouille' : 'text-gray-200'}`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  id="isActive"
                  checked={formData.isActive} 
                  onChange={e => setFormData({ ...formData, isActive: e.target.checked })} 
                  className="w-4 h-4 rounded border-gray-300 text-rouille focus:ring-rouille"
                />
                <label htmlFor="isActive" className="text-gray-600 text-sm font-light">
                  Actif (visible sur le site)
                </label>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-rouille text-white py-2.5 rounded-xl text-sm font-light hover:bg-rouille/80 transition">
                  {editing ? 'Mettre à jour' : 'Ajouter'}
                </button>
                <button 
                  type="button" 
                  onClick={() => { setShowForm(false); setEditing(null) }} 
                  className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl text-sm font-light hover:bg-gray-200 transition"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Liste des avis */}
      {filteredTestimonials.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <p className="text-gray-400 font-light">Aucun avis trouvé</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredTestimonials.map(t => (
            <div 
              key={t._id} 
              className={`bg-white rounded-2xl shadow-sm border transition-all duration-300 hover:shadow-md ${
                t.isActive ? 'border-gray-100' : 'border-orange-100 bg-orange-50/30'
              }`}
            >
              <div className="p-5">
                <div className="flex flex-wrap justify-between items-start gap-3">
                  {/* Info client */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-medium text-gray-800">{t.name}</h3>
                      {!t.isActive && (
                        <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                          En attente
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 mt-0.5">{t.role}</p>
                    
                    {/* Étoiles */}
                    <div className="flex gap-0.5 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < t.rating ? 'text-rouille' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                    
                    {/* Contenu */}
                    <p className="text-gray-600 mt-3 text-sm leading-relaxed italic">
                      "{t.content}"
                    </p>
                    
                    {/* Date */}
                    <p className="text-gray-300 text-[10px] mt-3">
                    {new Date(t.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleActive(t._id, t.isActive)}
                      className={`px-3 py-1.5 rounded-full text-xs transition ${
                        t.isActive 
                          ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' 
                          : 'bg-green-100 text-green-600 hover:bg-green-200'
                      }`}
                      title={t.isActive ? "Désactiver" : "Activer"}
                    >
                      {t.isActive ? 'Désactiver' : 'Activer'}
                    </button>
                    <button
                      onClick={() => handleEdit(t)}
                      className="p-1.5 text-gray-400 hover:text-rouille transition"
                      title="Modifier"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 transition"
                      title="Supprimer"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TestimonialsAdmin