import { randomBytes } from "node:crypto";
import { readDatabase, updateDatabase } from "../data/db.js";
import { aplicarConsulta } from "../utils/query.js";

const findIndexById = (pets, id) => pets.findIndex((pet) => pet.id === id);

const novoId = () => randomBytes(12).toString("hex");

/**
 * Model JSON: primeira implementação da camada de dados (Aulas 02-08).
 * Mantido como driver local/fallback e com a mesma interface do model Mongo.
 */
export const PetsJsonModel = {
  async listar(consulta = {}) {
    const pets = await readDatabase();
    return aplicarConsulta(pets, consulta);
  },

  async buscarPorId(id) {
    const pets = await readDatabase();
    return pets.find((pet) => pet.id === id) ?? null;
  },

  async criar(data) {
    const now = new Date().toISOString();
    const pet = {
      id: novoId(),
      ...data,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    };

    await updateDatabase((pets) => {
      pets.push(pet);
      return pet;
    });

    return pet;
  },

  async atualizar(id, changes) {
    const now = new Date().toISOString();

    return updateDatabase((pets) => {
      const index = findIndexById(pets, id);

      if (index === -1) {
        return null;
      }

      const current = pets[index];
      const updated = {
        ...current,
        ...changes,
        id: current.id,
        createdAt: current.createdAt,
        deletedAt: current.deletedAt,
        updatedAt: now,
      };

      pets[index] = updated;
      return updated;
    });
  },

  async arquivar(id) {
    const now = new Date().toISOString();

    return updateDatabase((pets) => {
      const index = findIndexById(pets, id);

      if (index === -1 || pets[index].deletedAt) {
        return false;
      }

      pets[index] = {
        ...pets[index],
        deletedAt: now,
        updatedAt: now,
      };

      return true;
    });
  },

  async restaurar(id) {
    const now = new Date().toISOString();

    return updateDatabase((pets) => {
      const index = findIndexById(pets, id);

      if (index === -1 || !pets[index].deletedAt) {
        return null;
      }

      const restored = {
        ...pets[index],
        deletedAt: null,
        updatedAt: now,
      };

      pets[index] = restored;
      return restored;
    });
  },
};
