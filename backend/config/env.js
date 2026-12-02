/**
 * Configuração centralizada da API.
 * Quando DATABASE_URL existe, o driver Prisma/MongoDB é usado; caso contrário
 * a API continua funcionando com o banco JSON local (útil para desenvolvimento
 * e para a defesa sem depender da internet).
 */
const boolean = (value) =>
  ["1", "true", "yes", "on"].includes(String(value ?? "").trim().toLowerCase());

export const PORT = Number(process.env.PORT) || 3000;

export const usarMongo = boolean(process.env.USAR_MONGO) || Boolean(
  process.env.DATABASE_URL?.trim(),
);

export const corsOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const apiVersion = "/api/v1";
