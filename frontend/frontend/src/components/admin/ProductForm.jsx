import { useState } from 'react'
import axios from 'axios'

const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState(product || {
    name: '', category: '', description: '', price: '', image: '', colors: [], sizes: [], isAvailable: true
  })
  const [uploading, setUploading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleArrayChange = (e, field) => {
    const values = e.target.value.split(',').map(s => s.trim())
    setFormData({ ...formData, [field]: values })
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    const uploadFormData = new FormData()
    uploadFormData.append('image', file)

    try {
      const token = localStorage.getItem('adminToken')
      const res = await axios.post('http://localhost:5000/api/upload', uploadFormData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` }
      })
      setFormData({ ...formData, image: res.data.url })
    } catch (error) {
      alert('Erreur lors de l\'upload')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...formData, price: parseFloat(formData.price) })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onCancel}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <h2 className="text-xl font-light text-gray-800 mb-4">{product ? 'Modifier' : 'Ajouter'} un produit</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Nom</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Catégorie</label>
              <select name="category" required value={formData.category} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none">
                <option value="">Sélectionnez</option>
                <option value="bourse">Bourse</option>
                <option value="totebag">Tote bag</option>
                <option value="trousse">Trousse</option>
                <option value="scrunchie">Scrunchie</option>
                <option value="pochette_pc">Pochette PC</option>
                <option value="sac_yoga">Sac yoga</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Description</label>
              <textarea name="description" rows="3" value={formData.description} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none resize-none"></textarea>
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Prix (DT)</label>
              <input type="number" name="price" step="0.1" required value={formData.price} onChange={handleChange} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Image</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border border-gray-200 rounded-xl p-2.5 text-sm" />
              {uploading && <p className="text-sm text-gray-400 mt-1">Upload en cours...</p>}
              {formData.image && <img src={formData.image} alt="Preview" className="mt-2 h-32 object-cover rounded-xl" />}
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Couleurs (séparées par virgule)</label>
              <input type="text" value={formData.colors?.join(', ') || ''} onChange={e => handleArrayChange(e, 'colors')} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none" placeholder="Beige, Noir, Vert" />
            </div>
            <div>
              <label className="block text-gray-500 text-sm font-light mb-1">Tailles (séparées par virgule)</label>
              <input type="text" value={formData.sizes?.join(', ') || ''} onChange={e => handleArrayChange(e, 'sizes')} className="w-full border border-gray-200 rounded-xl p-2.5 focus:border-rouille/50 focus:outline-none" placeholder="S, M, L" />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="bg-rouille text-white px-6 py-2.5 rounded-full text-sm font-light hover:bg-rouille/80 transition">Enregistrer</button>
              <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-600 px-6 py-2.5 rounded-full text-sm font-light hover:bg-gray-300 transition">Annuler</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProductForm // ⚠️ Vérifiez que cette ligne est présente !