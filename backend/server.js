import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import Admin from "./src/models/Admin.js";
import bcrypt from "bcryptjs";

// Routes
import authRoutes from "./src/routes/auth.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import quoteRoutes from "./src/routes/quote.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import homeRoutes from "./src/routes/home.routes.js";
import uploadRoutes from "./src/routes/upload.routes.js";
import testimonialRoutes from "./src/routes/testimonial.routes.js";
import orderRoutes from "./src/routes/order.routes.js"; 
import contactRoutes from "./src/routes/contact.routes.js";
import optionRoutes from "./src/routes/option.routes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ==================== SÉCURITÉ ====================

// Helmet - Sécurise les headers HTTP
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false, // Désactivé pour faciliter le développement
}));

// CORS restreint
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://ton-site.com', 'https://www.ton-site.com']
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting général - 100 requêtes par minute
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100,
  message: { message: "Trop de requêtes, veuillez réessayer plus tard." },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting spécifique pour le login - 5 tentatives par 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: { message: "Trop de tentatives de connexion, réessayez dans 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

// Appliquer le rate limiting
app.use("/api/", apiLimiter);
app.use("/api/auth/login", loginLimiter);

// Limiter la taille des requêtes (prévention DoS)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware pour les fichiers statiques
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==================== ROUTES ====================
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/products", productRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/options", optionRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// ==================== FONCTIONS D'INITIALISATION ====================

// Fonction pour créer l'admin par défaut avec mot de passe hashé
const createAdmin = async () => {
  try {
    const exists = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    
    if (!exists) {
      // Hasher le mot de passe
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      
      await Admin.create({
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: 'superadmin',
        createdAt: new Date()
      });
      console.log("✅ Admin created with hashed password");
    } else {
      console.log("✅ Admin already exists");
    }
  } catch (error) {
    console.log("❌ Error creating admin:", error.message);
  }
};

// Initialisation des options si vide
const initOptionsIfEmpty = async () => {
  try {
    const Option = (await import("./src/models/Option.js")).default;
    const count = await Option.countDocuments();
    
    if (count === 0) {
      console.log("📦 Initialisation des options...");
      
      const optionsData = [
        // Types de produits
        { category: 'productTypes', label: 'Bourse en tissu', value: 'bourse', order: 1, isActive: true },
        { category: 'productTypes', label: 'Tote bag', value: 'totebag', order: 2, isActive: true },
        { category: 'productTypes', label: 'Trousse matelassée', value: 'trousse', order: 3, isActive: true },
        { category: 'productTypes', label: 'Scrunchie en satin', value: 'scrunchie', order: 4, isActive: true },
        { category: 'productTypes', label: 'Pochette PC', value: 'pochette_pc', order: 5, isActive: true },
        { category: 'productTypes', label: 'Sac de yoga', value: 'sac_yoga', order: 6, isActive: true },
        { category: 'productTypes', label: 'Autre', value: 'autre', order: 7, isActive: true },
        // Couleurs de tissu
        { category: 'fabricColors', label: 'Beige naturel', value: 'beige', order: 1, isActive: true },
        { category: 'fabricColors', label: 'Noir', value: 'noir', order: 2, isActive: true },
        { category: 'fabricColors', label: 'Blanc cassé', value: 'blanc', order: 3, isActive: true },
        { category: 'fabricColors', label: 'Vert olive', value: 'vert_olive', order: 4, isActive: true },
        // Couleurs de fil
        { category: 'threadColors', label: 'Blanc', value: 'blanc', order: 1, isActive: true },
        { category: 'threadColors', label: 'Noir', value: 'noir', order: 2, isActive: true },
        { category: 'threadColors', label: 'Beige', value: 'beige', order: 3, isActive: true },
        { category: 'threadColors', label: 'Marron', value: 'marron', order: 4, isActive: true },
      ];
      
      await Option.insertMany(optionsData);
      console.log(`✅ ${optionsData.length} options initialisées`);
    }
  } catch (error) {
    console.log("⚠️ Erreur init options:", error.message);
  }
};

// ==================== CONNEXION MONGODB ====================
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected");
    await createAdmin();
    await initOptionsIfEmpty();
    
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📦 Mode: ${process.env.NODE_ENV || 'development'}`);
    });
  })
  .catch(err => console.log("❌ MongoDB error:", err));

// ==================== GESTION DES ERREURS GLOBALES ====================

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée" });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error("❌ Erreur:", err.stack);
  res.status(500).json({ message: "Une erreur interne est survenue" });
});

export default app;