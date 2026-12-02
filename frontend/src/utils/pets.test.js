import { describe, expect, it } from "vitest";
import { filtrarPets } from "./filtros.js";
import { petEhValido, validarPet } from "./validacao.js";
import { calculateAge, formatPhone, normalizeText } from "./format.js";

const pets = [
  {
    id: "672a1f9c8e4b3d2a1c0b9e77",
    name: "Mel",
    species: "cao",
    breed: "Pug",
    size: "pequeno",
    birthDate: "2024-01-15",
    tutor: { name: "Ana Souza", phone: "67999999999", email: "ana@email.com" },
  },
  {
    id: "672a1f9c8e4b3d2a1c0b9e78",
    name: "Nino",
    species: "gato",
    breed: "Siamês",
    size: "medio",
    birthDate: null,
    tutor: { name: "Bruno Lima", phone: "(67) 98888-1111", email: null },
  },
];

const formularioValido = {
  name: "Mel",
  species: "cao",
  breed: "Pug",
  size: "pequeno",
  birthDate: "2024-01-15",
  tutor: { name: "Ana Souza", phone: "(67) 99999-9999", email: "" },
  notes: "",
};

describe("filtrarPets — busca no cliente (RF05)", () => {
  it("retorna todos quando o termo está vazio", () => {
    expect(filtrarPets(pets, "")).toHaveLength(2);
  });

  it("busca por nome ignorando caixa e acentos", () => {
    const encontrados = filtrarPets(pets, "  nino  ");
    expect(encontrados).toHaveLength(1);
    expect(encontrados[0].name).toBe("Nino");
  });

  it("busca pelo nome do tutor e aplica o filtro de espécie", () => {
    expect(filtrarPets(pets, "bruno")[0].name).toBe("Nino");
    expect(filtrarPets(pets, "", "cao")).toHaveLength(1);
    expect(filtrarPets(pets, "bruno", "cao")).toHaveLength(0);
  });
});

describe("validarPet — validação pura (RF06)", () => {
  it("não encontra erros em um formulário correto", () => {
    expect(validarPet(formularioValido)).toEqual({});
    expect(petEhValido(formularioValido)).toBe(true);
  });

  it("aponta campos obrigatórios vazios sem chamar a API", () => {
    const erros = validarPet({
      name: "",
      species: "cao",
      size: "pequeno",
      tutor: { name: "", phone: "" },
    });

    expect(erros.name).toBeTruthy();
    expect(erros["tutor.name"]).toBeTruthy();
    expect(erros["tutor.phone"]).toBeTruthy();
    expect(petEhValido(formularioValido)).toBe(true);
  });

  it("lança erro quando não recebe um objeto (toThrow)", () => {
    expect(() => validarPet(null)).toThrow("Dados do pet inválidos");
  });
});

describe("formatações auxiliares", () => {
  it("normaliza acentos e caixa para a busca", () => {
    expect(normalizeText("Siamês")).toBe("siames");
  });

  it("formata telefone com DDD", () => {
    expect(formatPhone("67999999999")).toBe("(67) 99999-9999");
  });

  it("calcula a idade a partir da data de nascimento", () => {
    expect(calculateAge(null)).toBe("Idade não informada");
    expect(calculateAge("2000-01-01")).toMatch(/\d+ anos/);
  });
});
