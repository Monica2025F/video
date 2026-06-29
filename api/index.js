import dotenv from "dotenv";
import express from "express";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send(" 🚀Servidor funcionando");
});

app.listen(3000, () => {
  console.log(" 🚀 Servidor iniciado en puerto 3000");
});