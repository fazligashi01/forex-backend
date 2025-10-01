import mongoose from "mongoose";

const BorgjSchema = new mongoose.Schema({
  klientId: { type: mongoose.Schema.Types.ObjectId, ref: "Klient", required: true },
  shuma: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Borgj", BorgjSchema);
