/**
 * DTO (Data Transfer Object): controla exatamente o que a API devolve.
 * Campos internos como `__v` nunca saem daqui; `deletedAt` só aparece quando
 * a listagem foi pedida com `includeDeleted=true` (visão de arquivados).
 */
export const toPetDTO = (pet, { includeDeleted = false } = {}) => {
  const id = String(pet.id ?? pet._id);
  const dto = {
    id,
    _id: id,
    name: pet.name,
    species: pet.species,
    breed: pet.breed ?? null,
    size: pet.size,
    birthDate: pet.birthDate ?? null,
    nextVisitAt: pet.nextVisitAt ?? null,
    tutor: {
      name: pet.tutor?.name,
      phone: pet.tutor?.phone,
      email: pet.tutor?.email ?? null,
    },
    notes: pet.notes ?? null,
    createdAt: pet.createdAt,
    updatedAt: pet.updatedAt,
  };

  if (includeDeleted) {
    dto.deletedAt = pet.deletedAt ?? null;
  }

  return dto;
};
