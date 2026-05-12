import express from "express";
import Testimonial from "../models/Testimonial.model.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// PUBLIC - récupérer seulement les témoignages actifs
router.get("/", async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - récupérer tous les témoignages
router.get("/admin", protect, async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUBLIC - créer un témoignage (admin ou client)
router.post("/", async (req, res) => {
  try {
    // S'assurer que isActive est false si non spécifié
    const testimonialData = {
      ...req.body,
      isActive: req.body.isActive === undefined ? false : req.body.isActive
    };
    const testimonial = await Testimonial.create(testimonialData);
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - modifier un témoignage
router.put("/:id", protect, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - supprimer un témoignage
router.delete("/:id", protect, async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: "Témoignage supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;