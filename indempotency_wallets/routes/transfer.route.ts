import express from "express";

import { transferMoney } from "../services/transfer.service";
const router = express.Router();

router.post("/transfer", async (req, res) => {
  try {
    const result = await transferMoney(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
