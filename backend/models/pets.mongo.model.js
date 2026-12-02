import prisma from "../lib/prisma.js";
import { aplicarConsulta, normalizarConsulta } from "../utils/query.js";
import { eObjectIdValido } from "../utils/ids.js";

const dePrisma = (pet) => ({
  ...pet,
  id: pet.id,
  tutor: typeof pet.tutor === "object" && pet.tutor !== null ? pet.tutor : {},
});

/**
 * Model MongoDB/Prisma (Aulas 12 e 14).
 * Os filtros textuais e a paginação usam os mesmos utilitários puros do
 * driver JSON, garantindo o mesmo contrato `{ data, meta }` nos dois modos.
 */
export const PetsMongoModel = {
  async listar(consulta = {}) {
    const { includeDeleted, species } = normalizarConsulta(consulta);
    const where = {
      ...(includeDeleted ? {} : { deletedAt: null }),
      ...(species ? { species } : {}),
    };

    const encontrados = await prisma.pet.findMany({ where });
    return aplicarConsulta(
      encontrados.map(dePrisma),
      normalizarConsulta(consulta),
    );
  },

  async buscarPorId(id) {
    if (!eObjectIdValido(id)) {
      return null;
    }

    const pet = await prisma.pet.findUnique({ where: { id: String(id) } });
    return pet ? dePrisma(pet) : null;
  },

  async criar(data) {
    const pet = await prisma.pet.create({ data });
    return dePrisma(pet);
  },

  async atualizar(id, changes) {
    if (!eObjectIdValido(id)) {
      return null;
    }

    const pet = await prisma.pet.update({
      where: { id: String(id) },
      data: changes,
    });
    return dePrisma(pet);
  },

  async arquivar(id) {
    if (!eObjectIdValido(id)) {
      return false;
    }

    const pet = await prisma.pet.update({
      where: { id: String(id) },
      data: { deletedAt: new Date() },
    });
    return Boolean(pet);
  },

  async restaurar(id) {
    if (!eObjectIdValido(id)) {
      return null;
    }

    const pet = await prisma.pet.update({
      where: { id: String(id) },
      data: { deletedAt: null },
    });
    return dePrisma(pet);
  },
};
