import { PetsModel } from "../models/pets.model.js";
import { normalizarConsulta } from "../utils/query.js";
import { eObjectIdValido } from "../utils/ids.js";

const normalizeTutor = (tutor) => ({
  name: tutor.name,
  phone: tutor.phone,
  email: tutor.email ?? null,
});

const normalizeCreate = (data) => ({
  name: data.name,
  species: data.species,
  breed: data.breed ?? null,
  size: data.size,
  birthDate: data.birthDate ?? null,
  nextVisitAt: data.nextVisitAt ?? null,
  tutor: normalizeTutor(data.tutor),
  notes: data.notes ?? null,
});

const existe = (pet) => Boolean(pet) && !pet.deletedAt;

/**
 * Service: regras de negócio. O controller não sabe como o pet é
 * persistido e o model não enxerga req/res.
 */
export const PetsService = {
  listar: (consulta = {}) =>
    PetsModel.listar(normalizarConsulta(consulta)),

  buscarPorId: async (id) => {
    if (!eObjectIdValido(id)) {
      return null;
    }

    const pet = await PetsModel.buscarPorId(id);
    return existe(pet) ? pet : null;
  },

  criar: (data) => PetsModel.criar(normalizeCreate(data)),

  atualizar: async (id, data) => {
    const current = await PetsModel.buscarPorId(id);

    if (!existe(current)) {
      return null;
    }

    const changes = { ...data };

    if (data.tutor) {
      changes.tutor = { ...current.tutor, ...data.tutor };
    }

    return PetsModel.atualizar(id, changes);
  },

  remover: async (id) => {
    const current = await PetsModel.buscarPorId(id);
    return existe(current) ? PetsModel.arquivar(id) : false;
  },

  restaurar: async (id) => {
    const current = await PetsModel.buscarPorId(id);

    if (!current || !current.deletedAt) {
      return null;
    }

    return PetsModel.restaurar(id);
  },
};
