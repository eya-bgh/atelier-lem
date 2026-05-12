import express from 'express'
import Admin from '../models/Admin.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

// Route de login admin
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    console.log('📧 Tentative login:', email)
    
    // Chercher l'admin dans la base de données
    const admin = await Admin.findOne({ email })
    
    if (!admin) {
      console.log('❌ Admin non trouvé')
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }
    
    // Utiliser la méthode comparePassword du modèle
    const isMatch = await admin.comparePassword(password)
    
    if (!isMatch) {
      console.log('❌ Mot de passe incorrect')
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }
    
    // Créer le token
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '7d' }
    )
    
    console.log('✅ Login réussi pour:', email)
    res.json({ token })
    
  } catch (error) {
    console.error('❌ Erreur:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router