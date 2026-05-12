import mongoose from "mongoose";

const homeContentSchema = new mongoose.Schema({
  mainImage: { type: String, default: "" },
  mainTitle: { type: String, default: "Bienvenue chez L'atelier LEM" },
  mainSubtitle: { type: String, default: "Des créations textiles éco-responsables, faites main avec amour" },
  aboutText: { type: String, default: "" },
  updatedAt: { type: Date, default: Date.now }
});

const HomeContent = mongoose.model("HomeContent", homeContentSchema);
export default HomeContent;