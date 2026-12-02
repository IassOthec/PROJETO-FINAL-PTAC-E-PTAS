import test from "node:test";
import assert from "node:assert/strict";
import { normalizarConsulta, aplicarConsulta } from "../utils/query.js";
import { eObjectIdValido } from "../utils/ids.js";
import { toPetDTO } from "../dtos/pet.dto.js";
import { createPetSchema } from "../schemas/pet.schema.js";

const pets = [
  {
    id: "672a1f9c8e4b3d2a1c0b9e77",
    name: "Mel",
    species: "cao",
    breed: "Pug",
    tutor: { name: "Ana Souza", phone: "67999999999", email: null },
    deletedAt: null,
    createdAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "672a1f9c8e4b3d2a1c0b9e78",
    name: "Nino",
    species: "gato",
    breed: "Siamês",
    tutor: { name: "Bruno Lima", phone: "67988888888", email: null },
    deletedAt: "2026-11-02T10:00:00.000Z",
    createdAt: "2026-10-01T10:00:00.000Z",
  },
];

test("normalizarConsulta aplica valores padrão e limita o page size", () => {
  assert.deepEqual(normalizarConsulta(), {
    includeDeleted: false,
    q: "",
    species: "",
    sort: "-createdAt",
    page: 1,
    limit: 10,
  });
  assert.equal(normalizarConsulta({ limit: 500 }).limit, 100);
  assert.equal(normalizarConsulta({ page: -2 }).page, 1);
  assert.equal(normalizarConsulta({ sort: "DROP TABLE" }).sort, "-createdAt");
});

test("aplicarConsulta filtra, ordena e monta o meta", () => {
  const resultado = aplicarConsulta(pets, { limit: 1, includeDeleted: "true" });

  assert.equal(resultado.meta.total, 2);
  assert.equal(resultado.meta.totalPages, 2);
  assert.equal(resultado.data.length, 1);
  assert.equal(resultado.data[0].name, "Mel");

  const porTermo = aplicarConsulta(pets, { q: "bruno" });
  assert.equal(porTermo.meta.total, 0, "arquivados ficam de fora por padrão");

  const comArquivado = aplicarConsulta(pets, {
    q: "bruno",
    includeDeleted: "true",
  });
  assert.equal(comArquivado.data[0].name, "Nino");
});

test("ids seguem o formato ObjectId de 24 hexadecimais", () => {
  assert.equal(eObjectIdValido("672a1f9c8e4b3d2a1c0b9e77"), true);
  assert.equal(eObjectIdValido("3f2504e0-4f89-11d3-9a0c-0305e82c3301"), false);
});

test("toPetDTO não vaza campos internos", () => {
  const dto = toPetDTO({ ...pets[0], __v: 0, deletedAt: null });

  assert.equal(dto.id, "672a1f9c8e4b3d2a1c0b9e77");
  assert.equal(dto._id, dto.id);
  assert.equal("__v" in dto, false);
  assert.equal("deletedAt" in dto, false);
  assert.equal(
    "deletedAt" in toPetDTO(pets[1], { includeDeleted: true }),
    true,
  );
});

test("schema zod rejeita campos desconhecidos e dados obrigatórios vazios", () => {
  const valido = {
    name: "Mel",
    species: "cao",
    size: "pequeno",
    tutor: { name: "Ana Souza", phone: "(67) 99999-9999" },
  };

  assert.equal(createPetSchema.safeParse(valido).success, true);
  assert.equal(createPetSchema.safeParse({ ...valido, oops: 1 }).success, false);
  assert.equal(createPetSchema.safeParse({}).success, false);
});
