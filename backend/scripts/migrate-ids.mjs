import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/**
 * Migração única: converte os ids UUID do projeto parcial para ObjectIds
 * (24 hex), formato exigido pelo contrato PTAS3. Os demais dados são mantidos.
 */
const DB_FILE = fileURLToPath(new URL("../data/pets.json", import.meta.url));
const OBJECT_ID = /^[a-f\d]{24}$/i;

const raw = await readFile(DB_FILE, "utf8");
const pets = JSON.parse(raw);
let convertidos = 0;

const atualizados = pets.map((pet) => {
  if (OBJECT_ID.test(String(pet.id))) {
    return pet;
  }

  convertidos += 1;
  return {
    ...pet,
    id: createHash("md5").update(String(pet.id)).digest("hex").slice(0, 24),
  };
});

await writeFile(DB_FILE, `${JSON.stringify(atualizados, null, 2)}\n`, "utf8");
console.log(`${convertidos} id(s) convertido(s) para ObjectId (24 hex).`);
