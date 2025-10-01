import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import klientetRoutes from "./routes/klientet.js";
import produktetRoutes from "./routes/produktet.js";
import faturatRoutes from "./routes/faturat.js";
import borgjetRoutes from "./routes/borgjet.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/klientet", klientetRoutes);
app.use("/api/produktet", produktetRoutes);
app.use("/api/faturat", faturatRoutes);
app.use("/api/borgjet", borgjetRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB u lidh!");
    app.listen(process.env.PORT, () => console.log(`🚀 Serveri në port ${process.env.PORT}`));
  })
  .catch(err => console.error("❌ Gabim në MongoDB:", err));
