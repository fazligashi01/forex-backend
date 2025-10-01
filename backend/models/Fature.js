import mongoose from "mongoose";

const FatureSchema = new mongoose.Schema({
  klientId: { type: mongoose.Schema.Types.ObjectId, ref: "Klient", required: true },
  produktet: [
    {
      produktId: { type: mongoose.Schema.Types.ObjectId, ref: "Produkt" },
      sasia: { type: Number, required: true },
      cmimi: { type: Number, required: true }
    }
  ],
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Fature", FatureSchema);
