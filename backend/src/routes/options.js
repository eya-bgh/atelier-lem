const express = require('express');
const router = express.Router();
const Option = require('../models/Option');

// GET - Récupérer les options par catégorie
router.get('/options/:category', async (req, res) => {
  try {
    const options = await Option.find({ 
      category: req.params.category, 
      isActive: true 
    }).sort('order');
    res.json(options);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADMIN - Récupérer toutes les options
router.get('/admin/options', async (req, res) => {
  try {
    const options = await Option.find().sort('category order');
    res.json(options);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADMIN - Ajouter une option
router.post('/admin/options', async (req, res) => {
  try {
    const option = new Option(req.body);
    await option.save();
    res.status(201).json(option);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADMIN - Modifier une option
router.put('/admin/options/:id', async (req, res) => {
  try {
    const option = await Option.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(option);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADMIN - Supprimer une option
router.delete('/admin/options/:id', async (req, res) => {
  try {
    await Option.findByIdAndDelete(req.params.id);
    res.json({ message: 'Option supprimée' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;