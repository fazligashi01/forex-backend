import mongoose from "mongoose";

const ProduktSchema = new mongoose.Schema({
  emri: { type: String, required: true },
  cmimiShitje: { type: Number, required: true }
});

export default mongoose.model("Produkt", ProduktSchema);
