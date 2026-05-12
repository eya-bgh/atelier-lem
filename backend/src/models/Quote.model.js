import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema({
  // Client info
  clientName: { type: String, required: true },
  clientEmail: { type: String, required: true },
  clientPhone: { type: String, required: true },
  clientAddress: { type: String, required: true },
  
  // Produit
  productType: { type: String, required: true },
  productName: { type: String, default: '' },
  
  // Dimensions
  height: { type: String, default: '' },
  width: { type: String, default: '' },
  measurements: { type: String, default: '' }, // Pour compatibilité avec ancienne version
  
  // Personnalisation
  fabricColor: { type: String, default: '' },
  threadColor: { type: String, default: '' },
  otherDetails: { type: String, default: '' },
  
  // Logo
  logoUrl: { type: String, default: '' },
  
  // Quantité
  quantity: { type: Number, default: 1 },
  
  // Status
  status: {
    type: String,
    enum: ["pending", "completed", "cancelled"],
    default: "pending"
  }
}, { timestamps: true });

const Quote = mongoose.model("Quote", quoteSchema);
export default Quote;