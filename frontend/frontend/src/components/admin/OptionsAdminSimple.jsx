import { useEffect, useState } from 'react'
import axios from 'axios'

const OptionsAdminSimple = () => {
  const [options, setOptions] = useState([])
  const [newLabel, setNewLabel] = useState('')
  const [newCategory, setNewCategory] = useState('productTypes')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('adminToken')

  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  })

  useEffect(() => {
    fetchOptions()
  }, [])

  const fetchOptions = async () => {
    try {
      const res = await api.get('/options')
      setOptions(res.data)
    } catch (error) {
      console.error('Erreur chargement:', error)
    }
  }

  const addOption = async () => {
    if (!newLabel.trim()) return

    setLoading(true)
    try {
      await api.post('/options', {
        category: newCategory,
        label: newLabel,
        value: newLabel.toLowerCase().replace(/ /g, '_')
      })
      setNewLabel('')
      fetchOptions()
    } catch (error) {
      alert("Erreur lors de l'ajout")
    } finally {
      setLoading(false)
    }
  }

  const deleteOption = async (id) => {
    if (window.confirm('Supprimer cette option ?')) {
      try {
        await api.delete(`/options/${id}`)
        fetchOptions()
      } catch (error) {
        alert('Erreur lors de la suppression')
      }
    }
  }

  const deleteAll = async () => {
    if (window.confirm('Supprimer TOUTES les options ?')) {
      try {
        await api.delete('/options')
        fetchOptions()
      } catch (error) {
        alert('Erreur suppression totale')
      }
    }
  }

  const categoryIcons = {
    productTypes: '📦',
    fabricColors: '🎨',
    threadColors: '🧵',
    zipColors: '🤐'  // 🔥 NOUVEAU
  }

  const categoryTitles = {
    productTypes: 'Types de produits',
    fabricColors: 'Couleurs de tissu',
    threadColors: 'Couleurs de fil',
    zipColors: 'Couleurs de fermeture éclair'  // 🔥 NOUVEAU
  }

  return (
    <div className="space-y-10">

      {/* AJOUT */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
        
        <div className="px-6 py-4 bg-gradient-to-r from-rouille/10 via-rouille/5 to-transparent border-b border-gray-100">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-3">
            <span className="w-1.5 h-6 bg-rouille rounded-full"></span>
            Ajouter une option
          </h3>
        </div>

        <div className="p-6 space-y-4">

          <div className="flex flex-col sm:flex-row gap-3">

            <select
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
              className="sm:w-56 border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-gray-50 focus:bg-white focus:border-rouille focus:ring-2 focus:ring-rouille/20 transition-all"
            >
              <option value="productTypes">📦 Type produit</option>
              <option value="fabricColors">🎨 Couleur tissu</option>
              <option value="threadColors">🧵 Couleur fil</option>
              <option value="zipColors">🤐 Couleur fermeture éclair</option>
            </select>

            <input
              type="text"
              value={newLabel}
              onChange={e => setNewLabel(e.target.value)}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50 focus:bg-white focus:border-rouille focus:ring-2 focus:ring-rouille/20 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && addOption()}
            />

            <button
              onClick={addOption}
              disabled={loading}
              className="bg-rouille text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-rouille/90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm disabled:bg-gray-300"
            >
              {loading ? 'Ajout...' : 'Ajouter'}
            </button>

          </div>

        </div>
      </div>

      {/* LISTE */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">

        <div className="px-6 py-4 bg-gradient-to-r from-rouille/10 via-rouille/5 to-transparent border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-3">
            <span className="w-1.5 h-6 bg-rouille rounded-full"></span>
            Options
          </h3>

          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {options.length} total
          </span>
        </div>

        <div className="p-6 space-y-6">

          {['productTypes', 'fabricColors', 'threadColors', 'zipColors'].map(cat => {
            const filteredOptions = options.filter(o => o.category === cat)

            return (
              <div key={cat}>

                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{categoryIcons[cat]}</span>

                  <h4 className="text-gray-700 font-medium">
                    {categoryTitles[cat]}
                  </h4>

                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                    {filteredOptions.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">

                  {filteredOptions.map(opt => (
                    <div
                      key={opt._id}
                      className="flex items-center gap-2 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-rouille/5 hover:to-rouille/10 border border-gray-200 px-4 py-1.5 rounded-full text-sm transition-all group"
                    >
                      <span className="text-gray-700">
                        {opt.label}
                      </span>

                      <button
                        onClick={() => deleteOption(opt._id)}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {filteredOptions.length === 0 && (
                    <div className="text-gray-400 text-sm italic py-2">
                      Aucune option
                    </div>
                  )}

                </div>
              </div>
            )
          })}

        </div>
      </div>

    </div>
  )
}

export default OptionsAdminSimple