import "dotenv/config";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import prisma from "../lib/prisma.js";
import { usarMongo } from "../config/env.js";

/** Seed do PTAS3: importa os pets de exemplo para o MongoDB Atlas. */
const DB_FILE = fileURLToPath(new URL("../data/pets.json", import.meta.url));

const run = async () => {
  if (!usarMongo || !prisma) {
    throw new Error(
      "Defina DATABASE_URL no backend/.env para rodar o seed no MongoDB Atlas.",
    );
  }

  const raw = await readFile(DB_FILE, "utf8");
  const pets = JSON.parse(raw);

  await prisma.pet.deleteMany({});

  await prisma.pet.createMany({
    data: pets.map((pet) => ({
      name: pet.name,
      species: pet.species,
      breed: pet.breed ?? null,
      size: pet.size,
      birthDate: pet.birthDate ?? null,
      nextVisitAt: pet.nextVisitAt ?? null,
      tutor: pet.tutor,
      notes: pet.notes ?? null,
      createdAt: new Date(pet.createdAt),
      updatedAt: new Date(pet.updatedAt ?? pet.createdAt),
      deletedAt: pet.deletedAt ? new Date(pet.deletedAt) : null,
    })),
  });

  console.log(`Seed concluído: ${pets.length} pets inseridos no MongoDB Atlas.`);
};

run()
  .catch((error) => {
    console.error(`Falha no seed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma?.$disconnect();
  });
