import { usarMongo } from "../config/env.js";

/**
 * Cliente Prisma singleton — criado somente quando há DATABASE_URL.
 * O import é dinâmico para que a API suba com o driver JSON sem exigir o
 * client gerado (`npx prisma generate`).
 */
let prisma = null;

if (usarMongo) {
  try {
    const { PrismaClient } = await import("@prisma/client");
    prisma = new PrismaClient({ log: ["error", "warn"] });
  } catch (error) {
    throw new Error(
      `Não foi possível iniciar o Prisma. Rode "npx prisma generate". Detalhe: ${error.message}`,
    );
  }
}

export default prisma;
