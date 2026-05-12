import express from "express";
import Option from "../models/Option.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// GET - Récupérer toutes les options
router.get("/", async (req, res) => {
  const options = await Option.find();
  res.json(options);
});

// POST - Ajouter une option (admin)
router.post("/", protect, async (req, res) => {
  const option = await Option.create(req.body);
  res.json(option);
});

// DELETE - Supprimer TOUTES les options (admin)
router.delete("/", protect, async (req, res) => {
  await Option.deleteMany({});
  res.json({ message: "Toutes les options supprimées" });
});

// 🔥 NOUVEAU : DELETE - Supprimer une option par ID (admin)
router.delete("/:id", protect, async (req, res) => {
  await Option.findByIdAndDelete(req.params.id);
  res.json({ message: "Option supprimée" });
});

export default router;