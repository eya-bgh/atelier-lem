const express = require('express')
const router = express.Router()
const Order = require('../models/Order')
const { authenticateToken } = require('../middleware/auth')

// GET toutes les commandes (admin)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET une commande par ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' })
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST créer une commande (depuis le panier)
router.post('/', async (req, res) => {
  try {
    const order = new Order(req.body)
    await order.save()
    res.status(201).json(order)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT mettre à jour le statut d'une commande
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    )
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' })
    res.json(order)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE supprimer une commande
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' })
    res.json({ message: 'Commande supprimée' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router