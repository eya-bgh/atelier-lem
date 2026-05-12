import express from 'express'
import Contact from '../models/Contact.js'

const router = express.Router()

// GET tous les messages de contact
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST nouveau message de contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body
    
    const newMessage = new Contact({
      name,
      email,
      phone,
      message,
      status: 'unread'
    })
    
    await newMessage.save()
    
    console.log('📧 Nouveau message:', name)
    
    res.status(201).json({ 
      success: true, 
      message: 'Message envoyé avec succès' 
    })
    
  } catch (error) {
    console.error('❌ Erreur:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de l\'envoi du message' 
    })
  }
})

// PUT marquer un message comme lu
router.put('/:id/read', async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    )
    res.json(message)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// DELETE supprimer un message
router.delete('/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id)
    res.json({ message: 'Message supprimé' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router