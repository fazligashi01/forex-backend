import mongoose from "mongoose";

const KlientSchema = new mongoose.Schema({
  emri: { type: String, required: true },
  email: String,
  telefoni: String
});

export default mongoose.model("Klient", KlientSchema);
