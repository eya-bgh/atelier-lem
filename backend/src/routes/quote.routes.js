import express from "express";
import Quote from "../models/Quote.model.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// PUBLIC - envoyer devis
router.post("/", async (req, res) => {
  try {
    const quote = await Quote.create(req.body);
    res.json(quote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - voir tous les devis
router.get("/", protect, async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    const pending = quotes.filter(q => q.status === "pending");
    const completed = quotes.filter(q => q.status === "completed");
    const cancelled = quotes.filter(q => q.status === "cancelled");
    res.json({ pending, completed, cancelled });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - update status
router.put("/:id", protect, async (req, res) => {
  try {
    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(quote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - supprimer devis
router.delete("/:id", protect, async (req, res) => {
  try {
    await Quote.findByIdAndDelete(req.params.id);
    res.json({ message: "Devis supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;