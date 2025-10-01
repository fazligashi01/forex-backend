import express from "express";
import Fature from "../models/Fature.js";
const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Fature.find().populate("klientId").populate("produktet.produktId"));
});

router.post("/", async (req, res) => {
  const { klientId, produktet } = req.body;
  const total = produktet.reduce((sum, p) => sum + p.cmimi * p.sasia, 0);
  const fature = new Fature({ klientId, produktet, total });
  await fature.save();
  res.json(fature);
});

export default router;
