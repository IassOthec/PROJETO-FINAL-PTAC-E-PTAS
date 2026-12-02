import { HttpError } from "../errors/http-error.js";
import { PetsService } from "../services/pets.service.js";
import { toPetDTO } from "../dtos/pet.dto.js";
import { normalizarConsulta } from "../utils/query.js";

const petNotFound = () => new HttpError(404, "Pet não encontrado");

/** GET /api/v1/pets — sempre no envelope { data, meta }. */
export const listar = async (req, res, next) => {
  try {
    const consulta = normalizarConsulta(req.query);
    const resultado = await PetsService.listar(consulta);

    res.status(200).json({
      data: resultado.data.map((pet) =>
        toPetDTO(pet, { includeDeleted: consulta.includeDeleted }),
      ),
      meta: resultado.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const buscarPorId = async (req, res, next) => {
  try {
    const pet = await PetsService.buscarPorId(req.params.id);

    if (!pet) {
      throw petNotFound();
    }

    res.status(200).json(toPetDTO(pet));
  } catch (error) {
    next(error);
  }
};

export const criar = async (req, res, next) => {
  try {
    const pet = await PetsService.criar(req.body);
    res.status(201).json(toPetDTO(pet));
  } catch (error) {
    next(error);
  }
};

export const atualizar = async (req, res, next) => {
  try {
    const pet = await PetsService.atualizar(req.params.id, req.body);

    if (!pet) {
      throw petNotFound();
    }

    res.status(200).json(toPetDTO(pet));
  } catch (error) {
    next(error);
  }
};

export const remover = async (req, res, next) => {
  try {
    const removed = await PetsService.remover(req.params.id);

    if (!removed) {
      throw petNotFound();
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const restaurar = async (req, res, next) => {
  try {
    const pet = await PetsService.restaurar(req.params.id);

    if (!pet) {
      throw new HttpError(404, "Pet arquivado não encontrado");
    }

    res.status(200).json(toPetDTO(pet));
  } catch (error) {
    next(error);
  }
};
