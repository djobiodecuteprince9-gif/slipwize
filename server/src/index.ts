import express from "express";
import cors from "cors";
import { analyzeSlip } from "./analysis";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.get("/test", (req, res) => {
  res.json({ ok: true });
});

/* ✅ REAL FEATURE ROUTE */
app.post("/analyze", (req, res) => {
  try {
    const { matches } = req.body;

    if (!Array.isArray(matches)) {
      return res.status(400).json({
        error: "matches must be an array",
      });
    }

    const result = analyzeSlip(matches);

    return res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "analysis failed",
    });
  }
});