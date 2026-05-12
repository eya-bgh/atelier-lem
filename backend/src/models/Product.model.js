import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // bourse, totebag, trousse, scrunchie, pochett pc, sac yoga
  description: String,
  price: { type: Number, required: true }, // en DT
  image: String,
  colors: [String], // couleurs disponibles
  sizes: [String], // tailles si applicable
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Product", productSchema);