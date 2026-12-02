import { SIZE_OPTIONS, SPECIES_OPTIONS, todayISO } from "./format.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/;

/**
 * Função pura de validação do formulário (Aula 09).
 * Não chama a API: o formulário só envia POST/PUT quando não há erros.
 */
export const validarPet = (valores) => {
  if (!valores || typeof valores !== "object") {
    throw new Error("Dados do pet inválidos");
  }

  const erros = {};
  const nome = String(valores.name ?? "").trim();
  const tutor = valores.tutor ?? {};

  if (nome.length < 2) {
    erros.name = "Informe o nome do pet (mínimo 2 caracteres).";
  } else if (nome.length > 60) {
    erros.name = "O nome pode ter no máximo 60 caracteres.";
  }

  if (!SPECIES_OPTIONS.some((option) => option.value === valores.species)) {
    erros.species = "Selecione uma espécie válida.";
  }

  if (!SIZE_OPTIONS.some((option) => option.value === valores.size)) {
    erros.size = "Selecione um porte válido.";
  }

  if (String(valores.breed ?? "").trim().length > 60) {
    erros.breed = "A raça pode ter no máximo 60 caracteres.";
  }

  if (valores.birthDate && valores.birthDate > todayISO()) {
    erros.birthDate = "A data de nascimento não pode estar no futuro.";
  }

  if (valores.nextVisitAt) {
    const value = String(valores.nextVisitAt);
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.test(value);

    if (!match) {
      erros.nextVisitAt = "Use uma data no formato AAAA-MM-DD.";
    } else {
      const [year, month, day] = value.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      const valid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

      if (!valid) {
        erros.nextVisitAt = "Informe uma data válida para o próximo retorno.";
      }
    }
  }

  if (String(tutor.name ?? "").trim().length < 2) {
    erros["tutor.name"] = "Informe o nome do tutor.";
  }

  if (!PHONE_REGEX.test(String(tutor.phone ?? "").trim())) {
    erros["tutor.phone"] = "Informe um telefone válido com DDD.";
  }

  const email = String(tutor.email ?? "").trim();

  if (email && !EMAIL_REGEX.test(email)) {
    erros["tutor.email"] = "Informe um e-mail válido.";
  }

  if (String(valores.notes ?? "").trim().length > 500) {
    erros.notes = "As observações podem ter no máximo 500 caracteres.";
  }

  return erros;
};

export const petEhValido = (valores) =>
  Object.keys(validarPet(valores)).length === 0;

/** Monta o payload da API a partir dos valores controlados do formulário. */
export const paraPayload = (valores) => ({
  name: String(valores.name).trim(),
  species: valores.species,
  breed: String(valores.breed ?? "").trim() || null,
  size: valores.size,
  birthDate: valores.birthDate || null,
  nextVisitAt: valores.nextVisitAt || null,
  tutor: {
    name: String(valores.tutor.name).trim(),
    phone: String(valores.tutor.phone).trim(),
    email: String(valores.tutor.email ?? "").trim() || null,
  },
  notes: String(valores.notes ?? "").trim() || null,
});
