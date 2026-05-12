import express from "express";
import Product from "../models/Product.model.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// PUBLIC - tous les produits
router.get("/", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// PUBLIC - produit par ID
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// ADMIN - créer produit
router.post("/", protect, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

// ADMIN - modifier produit
router.put("/:id", protect, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

// ADMIN - supprimer produit
router.delete("/:id", protect, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Produit supprimé" });
});

export default router;