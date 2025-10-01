import express from "express";
import Produkt from "../models/Produkt.js";
const router = express.Router();

router.get("/", async (req, res) => res.json(await Produkt.find()));

router.post("/", async (req, res) => {
  const produkt = new Produkt(req.body);
  await produkt.save();
  res.json(produkt);
});

export default router;
