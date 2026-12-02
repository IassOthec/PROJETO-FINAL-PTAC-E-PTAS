import "dotenv/config";
import express from "express";
import cors from "cors";
import apiRoutes from "./routes/index.js";
import { PetsModel, driverAtivo } from "./models/pets.model.js";
import { ensureDatabase } from "./data/db.js";
import prisma from "./lib/prisma.js";
import { apiVersion, corsOrigins, PORT } from "./config/env.js";
import { logMiddleware } from "./middleware/log.middleware.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: corsOrigins.includes("*") ? "*" : corsOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(logMiddleware);

app.get("/", (req, res) => {
  res.status(200).json({
    name: "PetCare API",
    description: "API REST de gestão de pets do Pet Shop (PTAS3)",
    version: "1.0.0",
    baseUrl: apiVersion,
    documentation: "/api",
    health: "/health",
  });
});

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "API de pets do PetCare",
    baseUrl: apiVersion,
    persistence: driverAtivo,
    envelope: "{ data, meta }",
    errors: "{ type, message, details? }",
    endpoints: [
      { method: "GET", path: "/api/v1/pets", description: "Lista com paginação, filtros e ordenação" },
      { method: "GET", path: "/api/v1/pets/:id", description: "Detalhe de um pet ativo" },
      { method: "POST", path: "/api/v1/pets", description: "Cadastra um pet (201)" },
      { method: "PUT", path: "/api/v1/pets/:id", description: "Atualiza um pet (200)" },
      { method: "DELETE", path: "/api/v1/pets/:id", description: "Arquiva um pet — soft delete (204)" },
      { method: "POST", path: "/api/v1/pets/:id/restore", description: "Restaura um pet arquivado (200)" },
      { method: "GET", path: "/health", description: "Status da API" },
    ],
  });
});

app.get("/health", async (req, res, next) => {
  try {
    const resultado = await PetsModel.listar({ includeDeleted: true });
    const itens = resultado.data;

    res.status(200).json({
      status: "ok",
      database: driverAtivo,
      pets: itens.filter((pet) => !pet.deletedAt).length,
      archived: itens.filter((pet) => pet.deletedAt).length,
      uptime: Number(process.uptime().toFixed(1)),
    });
  } catch (error) {
    next(error);
  }
});

app.use(apiVersion, apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const start = async () => {
  if (driverAtivo === "mongodb") {
    await prisma.$connect();
  } else {
    await ensureDatabase();
  }

  app.listen(PORT, () => {
    console.log("");
    console.log("  PetCare API — PTAS3");
    console.log(`  Base URL: http://localhost:${PORT}${apiVersion}`);
    console.log(`  Persistência: ${driverAtivo}`);
    console.log("");
  });
};

start().catch((error) => {
  console.error("Falha ao iniciar a API:", error.message);
  process.exit(1);
});
