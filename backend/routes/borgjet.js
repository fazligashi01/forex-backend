import express from "express";
import Borgj from "../models/Borgj.js";
const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Borgj.find().populate("klientId"));
});

router.post("/", async (req, res) => {
  const borgj = new Borgj(req.body);
  await borgj.save();
  res.json(borgj);
});

export default router;
