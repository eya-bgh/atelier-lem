import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  category: String,
  label: String,
  value: String
});

const Option = mongoose.model("Option", optionSchema);
export default Option;