import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { connection } from "./db.js";
import cursosRoutes from "./routes/cursos.routes.js";
import dotenv from "dotenv";
import pagosRoutes from "./routes/pagos.routes.js";
import authRoutes from "./routes/auth.routes.js";
import chatbotRoutes from "./chatbot/chatbot.routes.js";

dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:4200",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(express.static("public"));


// Servir archivos estáticos (imágenes)
app.use("/images", express.static("public/images"));


// Rutas
app.use("/api/cursos", cursosRoutes);
app.use("/api/pagos", pagosRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/chatbot", chatbotRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
