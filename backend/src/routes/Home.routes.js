import express from "express";
import HomeContent from "../models/HomeContent.model.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// PUBLIC - récupérer contenu home
router.get("/", async (req, res) => {
  try {
    let content = await HomeContent.findOne();
    if (!content) {
      content = await HomeContent.create({
        mainImage: "",
        mainTitle: "Bienvenue chez LEM Atelier",
        mainSubtitle: "Des créations textiles éco-responsables, faites main avec amour",
        aboutText: "LEM Atelier est une entreprise artisanale tunisienne spécialisée dans la création de produits textiles éco-responsables."
      });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN - modifier contenu home
router.put("/", protect, async (req, res) => {
  try {
    let content = await HomeContent.findOne();
    if (!content) {
      content = new HomeContent();
    }
    
    // Mettre à jour uniquement les champs reçus
    if (req.body.mainImage !== undefined) content.mainImage = req.body.mainImage;
    if (req.body.mainTitle !== undefined) content.mainTitle = req.body.mainTitle;
    if (req.body.mainSubtitle !== undefined) content.mainSubtitle = req.body.mainSubtitle;
    if (req.body.aboutText !== undefined) content.aboutText = req.body.aboutText;
    
    content.updatedAt = Date.now();
    await content.save();
    
    res.json(content);
  } catch (error) {
    console.error("Error updating home content:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;