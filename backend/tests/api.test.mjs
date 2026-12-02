import assertStrict from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const BASE_URL = process.env.API_URL || "http://localhost:3000";
const API = "/api/v1";
const DB_FILE = fileURLToPath(new URL("../data/pets.json", import.meta.url));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let createdId = null;

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const text = await response.text();
  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  return { status: response.status, data };
};

const assert = (condition, label, extra) => {
  if (!condition) {
    throw new Error(`${label}${extra ? ` — ${JSON.stringify(extra)}` : ""}`);
  }

  console.log(`PASS ${label}`);
};

const waitForApi = async () => {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const health = await request("/health");
      if (health.status === 200) {
        return health;
      }
    } catch {
      void 0;
    }

    await sleep(500);
  }

  throw new Error(
    `A API não respondeu em ${BASE_URL}. Inicie com "npm run dev:backend".`,
  );
};

const run = async () => {
  const health = await waitForApi();
  assert(health.status === 200, "GET /health responde 200");
  assert(
    ["json", "mongodb"].includes(health.data.database),
    "Health informa o driver ativo",
  );
  assert(typeof health.data.pets === "number", "Health informa a quantidade de pets");

  const active = await request(`${API}/pets?limit=100`);
  assert(
    active.status === 200 && Array.isArray(active.data.data),
    "GET /api/v1/pets devolve o envelope { data, meta }",
  );
  assert(
    active.data.meta.total >= active.data.data.length,
    "Meta.total acompanha a listagem",
  );

  const all = await request(`${API}/pets?includeDeleted=true&limit=100`);
  assert(
    all.status === 200 && Array.isArray(all.data.data),
    "GET com includeDeleted=true devolve a lista completa",
  );
  assert(
    all.data.data.length >= active.data.data.length,
    "Listagem completa inclui os arquivados",
  );

  const initialActive = active.data.meta.total;

  const empty = await request(`${API}/pets`, { method: "POST", body: "{}" });
  assert(empty.status === 400, "POST vazio responde 400", empty);
  assert(
    empty.data.type === "validation_error" && empty.data.details?.length >= 2,
    "Erro 400 segue { type, message, details }",
    empty.data,
  );

  const invalid = await request(`${API}/pets`, {
    method: "POST",
    body: JSON.stringify({
      name: "A",
      species: "dinossauro",
      size: "gigante",
      birthDate: "2030-01-01",
      tutor: { name: "B", phone: "123" },
    }),
  });
  assert(invalid.status === 400, "POST com dados inválidos responde 400", invalid);
  assert(
    invalid.data.details?.some((error) => error.field === "tutor.phone"),
    "Validação aponta o telefone do tutor",
    invalid.data,
  );

  const created = await request(`${API}/pets`, {
    method: "POST",
    body: JSON.stringify({
      name: "Bolinha QA",
      species: "cao",
      breed: "SRD",
      size: "pequeno",
      birthDate: "2024-01-15",
      tutor: {
        name: "QA Tutor",
        phone: "(67) 99999-0000",
        email: "qa@email.com",
      },
      notes: "Pet criado pelo teste automatizado.",
    }),
  });
  assert(created.status === 201, "POST válido responde 201", created);
  assert(
    created.data.id === created.data._id && /^[a-f\d]{24}$/i.test(created.data.id),
    "POST devolve _id(ObjectId) e seu alias id",
  );
  assertStrict.equal("__v" in created.data, false, "DTO não vaza __v");

  createdId = created.data.id;

  const detail = await request(`${API}/pets/${createdId}`);
  assert(
    detail.status === 200 && detail.data.id === createdId,
    "GET /api/v1/pets/:id retorna o detalhe",
  );

  const activeAfterCreate = await request(`${API}/pets?limit=100`);
  assert(
    activeAfterCreate.data.meta.total === initialActive + 1,
    "POST adiciona um pet à listagem ativa",
  );

  const updated = await request(`${API}/pets/${createdId}`, {
    method: "PUT",
    body: JSON.stringify({
      name: "Bolinha QA Atualizado",
      tutor: { phone: "(67) 98888-1111" },
    }),
  });
  assert(updated.status === 200, "PUT responde 200", updated);
  assert(updated.data.name === "Bolinha QA Atualizado", "PUT atualiza o nome");
  assert(
    updated.data.tutor.name === "QA Tutor",
    "PUT preserva campos não enviados do tutor",
  );

  const emptyPut = await request(`${API}/pets/${createdId}`, {
    method: "PUT",
    body: "{}",
  });
  assert(emptyPut.status === 400, "PUT vazio responde 400", emptyPut);

  const removed = await request(`${API}/pets/${createdId}`, {
    method: "DELETE",
  });
  assert(removed.status === 204, "DELETE responde 204", removed);

  const afterDelete = await request(`${API}/pets/${createdId}`);
  assert(
    afterDelete.status === 404 && afterDelete.data.type === "not_found",
    "Pet arquivado não aparece no detalhe (404 padronizado)",
  );

  const activeAfterDelete = await request(`${API}/pets?limit=100`);
  assert(
    activeAfterDelete.data.meta.total === initialActive,
    "Soft delete remove da listagem ativa",
  );

  const allAfterDelete = await request(
    `${API}/pets?includeDeleted=true&limit=100`,
  );
  assert(
    allAfterDelete.data.data.some(
      (pet) => pet.id === createdId && pet.deletedAt,
    ),
    "Soft delete mantém o pet na listagem completa",
  );

  const restored = await request(`${API}/pets/${createdId}/restore`, {
    method: "POST",
  });
  assert(
    restored.status === 200,
    "Restore responde 200",
    restored,
  );

  const removedAgain = await request(`${API}/pets/${createdId}`, {
    method: "DELETE",
  });
  assert(removedAgain.status === 204, "DELETE do pet restaurado responde 204");

  const unknown = await request("/rota-inexistente");
  assert(unknown.status === 404, "Rota inexistente responde 404", unknown);

  const malformed = await fetch(`${BASE_URL}${API}/pets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{ isso não é json",
  });
  assert(malformed.status === 400, "JSON malformado responde 400");

  const unknownField = await request(`${API}/pets`, {
    method: "POST",
    body: JSON.stringify({
      name: "Teste",
      species: "cao",
      size: "pequeno",
      tutor: { name: "Teste", phone: "(67) 99999-0000" },
      campoExtra: true,
    }),
  });
  assert(unknownField.status === 400, "Campo desconhecido responde 400 (strict)");

  const missing = await request(`${API}/pets/000000000000000000000000`, {
    method: "DELETE",
  });
  assert(missing.status === 404, "DELETE de id inexistente responde 404");

  const ordered = await request(`${API}/pets?sort=name&limit=3`);
  assert(
    ordered.data.data.length <= 3 &&
      ordered.data.meta.limit === 3,
    "Paginação e ordenação respondem com meta coerente",
  );

  console.log("\nTodos os testes da API passaram.");
};

run()
  .catch((error) => {
    console.error(`\nFALHA: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (!createdId) {
      return;
    }

    try {
      const raw = await readFile(DB_FILE, "utf8");
      const pets = JSON.parse(raw);
      const filtered = pets.filter((pet) => pet.id !== createdId);

      if (filtered.length === pets.length) {
        return;
      }

      await writeFile(DB_FILE, `${JSON.stringify(filtered, null, 2)}\n`, "utf8");
      console.log("Pet de teste removido do banco JSON.");
    } catch {
      void 0;
    }
  });
