# PetCare · Gestão de Pet Shop (PTAS3 + PTAC4)

**Tema declarado:** PetCare — sistema que gerencia o cadastro de **pets e tutores de um pet shop**, consumindo o recurso `/api/v1/pets` da API Express entregue no PTAS3 (mesmo tema nas duas metades).

Repositório único com as duas partes do trabalho:

| Pasta | Disciplina | O que contém |
| --- | --- | --- |
| [`backend/`](./backend/README.md) | PTAS3 | API Express + Prisma/MongoDB Atlas, zod, camadas, CORS, `/api/v1` |
| [`frontend/`](./frontend/README.md) | PTAC4 | Painel React + Vite, helper de API, CRUD, busca, testes Vitest/RTL |

Autora: **Marjorie da Silva Santos** · IFMS 2026/02 · entrega até 04/12/2026.

---

## 1. Contrato da API (Opção A — API própria)

- **Base URL:** `http://localhost:3000/api/v1`
- **Recurso:** `/pets`
- **Envelope de lista:** `{ "data": [...], "meta": { total, page, limit, totalPages } }`
- **Erros:** `{ "type", "message", "details?" }`
- **CORS:** `http://localhost:5173` liberado
- **ID:** ObjectId do MongoDB (24 hex), devolvido como `_id` e `id`

| Verbo | Rota | Corpo | Resposta | Erros |
| --- | --- | --- | --- | --- |
| GET | `/api/v1/pets?page=1&limit=10&sort=-createdAt&q=&species=&includeDeleted=true` | — | 200 `{ data, meta }` | — |
| GET | `/api/v1/pets/:id` | — | 200 DTO do pet | 404 |
| POST | `/api/v1/pets` | `{ name, species, breed, size, birthDate, tutor, notes }` | 201 DTO criado | 400 |
| PUT | `/api/v1/pets/:id` | campos parciais | 200 DTO atualizado | 400, 404 |
| DELETE | `/api/v1/pets/:id` | — | 204 (soft delete) | 404 |
| POST | `/api/v1/pets/:id/restore` | — | 200 DTO restaurado | 404 |

### Campos do recurso

| Campo | Tipo | Obrigatório | Uso no front |
| --- | --- | --- | --- |
| `name` | string (2–60) | sim | título do cartão + busca |
| `species` | `cao`, `gato`, `ave`, `roedor`, `reptil`, `outro` | sim | filtro por espécie + badge |
| `breed` | string (≤ 60) ou null | não | linha de detalhes + busca |
| `size` | `pequeno`, `medio`, `grande` | sim | detalhes do cartão |
| `birthDate` | `AAAA-MM-DD` ou null | não | cálculo da idade |
| `nextVisitAt` | `AAAA-MM-DD` ou null | não | próximo retorno/vacina + alerta visual |
| `tutor.name` | string | sim | detalhes + busca |
| `tutor.phone` | string com DDD | sim | detalhes + busca |
| `tutor.email` | e-mail ou null | não | detalhes + busca |
| `notes` | string (≤ 500) ou null | não | ficha do pet |

> O front não adapta campos: ele envia e lê exatamente os nomes acima.

---

## 2. Como rodar

Pré-requisito: **Node.js 18+** e, opcionalmente, um cluster **MongoDB Atlas**.

```bash
# na raiz do repositório
npm install
npm run dev            # sobe API (:3000) e front (:5173) juntos
```

Serviços:

| Serviço | URL |
| --- | --- |
| API | http://localhost:3000 |
| Documentação da API | http://localhost:3000/api |
| Health check | http://localhost:3000/health |
| Front React | http://localhost:5173 |

Comandos úteis:

```bash
npm run dev:backend       # só a API (nodemon)
npm run dev:frontend      # só o Vite
npm run start:backend     # API sem nodemon
npm test                  # testes unitários do backend + Vitest/RTL do front
npm run test:api          # integração: exige a API rodando
npm run build:frontend    # build de produção (sem erros)
```

### Banco de dados

Sem `.env`, a API usa o **banco JSON local** (`backend/data/pets.json`, 16 pets — 13 ativos e 3 arquivados). Para usar o **MongoDB Atlas via Prisma**:

```bash
cp backend/.env.example backend/.env   # preencha DATABASE_URL
npm run prisma:generate --workspace backend
npm run prisma:push --workspace backend
npm run seed --workspace backend
npm run start:backend
```

O `.env` **não é versionado**. As credenciais reais do Atlas devem ser informadas ao professor no AVEA, junto com a liberação do IP dele na whitelist do cluster.

---

## 3. NoSQL vs SQL (RF10)

Documento **real** devolvido por `GET /api/v1/pets?limit=1`:

```json
{
  "id": "12016e5288ffb900744932fa",
  "_id": "12016e5288ffb900744932fa",
  "name": "milli",
  "species": "cao",
  "breed": "Labrador",
  "size": "pequeno",
  "birthDate": "2026-11-03",
  "nextVisitAt": null,
  "tutor": {
    "name": "Sonia",
    "phone": "6799653244",
    "email": null
  },
  "notes": null,
  "createdAt": "2026-11-06T00:57:00.401Z",
  "updatedAt": "2026-11-06T00:58:04.471Z"
}
```

No MongoDB, um **documento** é um registro autocontido em BSON — o JSON acima é um pet com o tutor já aninhado, sem `JOIN`. Uma **coleção** é o conjunto desses documentos (aqui, `pets`), equivalente aproximado a uma tabela do SQL, mas sem exigir que todos os documentos tenham exatamente o mesmo conjunto de campos. O `_id` é um **ObjectId de 24 caracteres hexadecimais** gerado pelo MongoDB (ex.: `12016e5288ffb900744932fa`); já o `id` numérico de um banco relacional (ou do JSONPlaceholder) é um inteiro sequencial criado pela própria aplicação/serviço. Por isso a URL do PUT/DELETE do front recebe uma string de 24 hex, e não um número — a API expõe `_id` e o alias `id` com o mesmo valor para facilitar o consumo. O DTO deliberadamente omite `__v` e só inclui `deletedAt` quando `includeDeleted=true`, porque o soft delete é detalhe de persistência (Aula 13).

---

## 4. Cobertura dos requisitos

### PTAC4 (front)

| Requisito | Onde está |
| --- | --- |
| RF01 listar, estados, `AbortController`, envelope | `frontend/src/hooks/usePets.js`, `src/services/pets.api.js` |
| RF02 cadastrar sem refazer GET | `handleSubmit` em `src/App.jsx` + `criar` no hook |
| RF03 editar com PUT e `map` | `PetFormModal.jsx` + `atualizar` no hook |
| RF04 excluir com DELETE e `filter` | `ConfirmDialog.jsx` + `remover` no hook |
| RF05 busca em função pura | `src/utils/filtros.js` |
| RF06 validação sem API | `src/utils/validacao.js` + `PetFormModal.jsx` |
| RF07 helper único | `src/api.js` (zero `fetch` fora dele) |
| RF08 4+ testes com `toThrow` | `src/utils/pets.test.js` (9 testes) |
| RF09 2+ testes RTL | `src/components/PetCard.test.jsx`, `PetFormModal.test.jsx` |
| RF10 NoSQL vs SQL | seção 3 deste README |

### PTAS3 (API)

| Requisito | Onde está |
| --- | --- |
| Rotas versionadas, envelope, DTO, erros padronizados | `backend/routes/`, `controllers/`, `dtos/`, `middleware/` |
| Prisma/MongoDB + soft delete + seed | `backend/prisma/`, `backend/models/`, `backend/data/pets.json` |
| zod + camadas + CORS | `backend/schemas/`, `services/`, `models/`, `server.js` |
| Testes da API | `backend/tests/api.test.mjs` (30 asserções) |

---

## 5. Entrega

- Repositório: **público** ou com o professor como colaborador.
- Marco 26/11: link do repositório + acesso ao Atlas publicados no AVEA.
- Link final no AVEA até **04/12/2026, 23h59**.
- Histórico de commits feitos pela conta da autora ao longo do desenvolvimento.
- `.gitignore` com `node_modules/`, `dist/` e `.env` — nenhum `.env` commitado.
