import mongoose from "mongoose";
import dotenv from "dotenv";
import HomeContent from "./src/models/HomeContent.model.js";

dotenv.config();

const resetHome = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  
  await HomeContent.deleteMany({});
  
  await HomeContent.create({
    mainImage: "",
    mainTitle: "Bienvenue chez L'atelier LEM",
    mainSubtitle: "Des créations textiles éco-responsables, faites main avec amour",
    aboutText: "L'atelier LEM est une entreprise artisanale tunisienne spécialisée dans la création de produits textiles éco-responsables."
  });
  
  console.log("✅ Home content réinitialisé !");
  process.exit();
};

resetHome();