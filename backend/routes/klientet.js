import express from "express";
import Klient from "../models/Klient.js";
const router = express.Router();

router.get("/", async (req, res) => res.json(await Klient.find()));

router.post("/", async (req, res) => {
  const klient = new Klient(req.body);
  await klient.save();
  res.json(klient);
});

export default router;
