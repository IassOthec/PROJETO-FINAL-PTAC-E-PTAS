import { normalizeText } from "./format.js";

/**
 * Busca feita inteiramente no cliente (RF05) — sem nova requisição.
 * Função pura: recebe a lista, o termo e a espécie e devolve outra lista.
 */
export const filtrarPets = (pets = [], termo = "", especie = "todos") => {
  const termoNormalizado = normalizeText(termo);
  const lista = Array.isArray(pets) ? pets : [];

  return lista.filter((pet) => {
    if (especie && especie !== "todos" && pet.species !== especie) {
      return false;
    }

    if (!termoNormalizado) {
      return true;
    }

    const texto = normalizeText(
      [
        pet.name,
        pet.breed,
        pet.tutor?.name,
        pet.tutor?.phone,
        pet.tutor?.email,
      ]
        .filter(Boolean)
        .join(" "),
    );

    return texto.includes(termoNormalizado);
  });
};
