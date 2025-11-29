import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import relationalRoutes from "./routes/relationalRoutes.js";
import { ping } from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    const ok = await ping();
    res.json({ status: ok ? "ok" : "degraded" });
  } catch (e) {
    res.status(500).json({ status: "error", details: e.message });
  }
});

app.use("/", relationalRoutes);

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
app.listen(PORT, () => {
  console.log(`Servidor iniciado na porta ${PORT}`);
});
