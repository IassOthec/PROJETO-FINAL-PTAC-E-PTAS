# PetCare API — PTAS3

API REST de gestão de pets do Pet Shop. Express + camadas (`routes → controllers → services → models`), validação com zod, CORS, erro padronizado, soft delete e persistência em **MongoDB Atlas via Prisma** (com fallback JSON para desenvolvimento local).

## Setup

```bash
cd backend
npm install
cp .env.example .env          # Windows: copy .env.example .env
# edite .env e informe DATABASE_URL do seu cluster Atlas
npx prisma generate
npx prisma db push
npm run seed
npm start
```

Variáveis de ambiente:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `PORT` | `3000` | Porta da API |
| `CORS_ORIGIN` | `http://localhost:5173` | Origens permitidas (separadas por vírgula) |
| `DATABASE_URL` | vazia | String de conexão do Atlas; sem ela, usa `data/pets.json` |

> **Acesso ao Atlas para correção:** informe no AVEA o usuário/senha (ou a string de conexão) e adicione o IP do professor na whitelist do cluster. Nunca commite o `.env`.

### Seed

`npm run seed` importa os **16 pets** de `data/pets.json` (13 ativos + 3 arquivados) para a coleção `pets`. O comando substitui o conteúdo da coleção — não rode em produção.

---

## Contrato

Base: `http://localhost:3000/api/v1` · Recurso: `/pets`

| Verbo | Rota | Corpo | Resposta | Erros |
| --- | --- | --- | --- | --- |
| GET | `/pets` | — | 200 `{ data, meta }` | — |
| GET | `/pets?page=1&limit=10&sort=-name&q=mel&species=cao&includeDeleted=true` | — | 200 `{ data, meta }` | — |
| GET | `/pets/:id` | — | 200 DTO | 404 |
| POST | `/pets` | `{ name, species, breed, size, birthDate, nextVisitAt, tutor: { name, phone, email }, notes }` | 201 DTO | 400 |
| PUT | `/pets/:id` | qualquer subconjunto dos campos | 200 DTO | 400, 404 |
| DELETE | `/pets/:id` | — | 204 | 404 |
| POST | `/pets/:id/restore` | — | 200 DTO | 404 |

Query params aceitos na listagem: `page`, `limit` (máx. 100), `sort` (`name`, `createdAt`, `updatedAt`, `species`, com `-` para desc), `q` (nome, raça ou dados do tutor), `species` e `includeDeleted`.

Erros sempre no formato `{ "type": "not_found", "message": "Pet não encontrado" }`. Erros de validação incluem `details: [{ field, message }]`.

Exemplo de lista:

```json
{
  "data": [
    {
      "id": "12016e5288ffb900744932fa",
      "_id": "12016e5288ffb900744932fa",
      "name": "milli",
      "species": "cao",
      "breed": "Labrador",
      "size": "pequeno",
      "birthDate": "2026-11-03",
      "nextVisitAt": null,
      "tutor": { "name": "Sonia", "phone": "6799653244", "email": null },
      "notes": null,
      "createdAt": "2026-11-06T00:57:00.401Z",
      "updatedAt": "2026-11-06T00:58:04.471Z"
    }
  ],
  "meta": { "total": 13, "page": 1, "limit": 10, "totalPages": 2 }
}
```

### Exemplos de curl

```bash
# listar (envelope + CORS)
curl -i -H "Origin: http://localhost:5173" http://localhost:3000/api/v1/pets?limit=2

# criar pet
curl -X POST http://localhost:3000/api/v1/pets \
  -H "Content-Type: application/json" \
  -d '{"name":"Mel","species":"cao","breed":"Pug","size":"pequeno","birthDate":"2024-01-15","nextVisitAt":"2026-12-10","tutor":{"name":"Ana Souza","phone":"(67) 99999-9999"},"notes":""}'

# editar (PUT parcial)
curl -X PUT http://localhost:3000/api/v1/pets/12016e5288ffb900744932fa \
  -H "Content-Type: application/json" \
  -d '{"name":"Millie","tutor":{"phone":"(67) 98888-1111"}}'

# soft delete (204)
curl -i -X DELETE http://localhost:3000/api/v1/pets/12016e5288ffb900744932fa
```

---

## Como o front PTAC4 consome esta API

O cliente React usa `VITE_API_URL` (padrão `http://localhost:3000`) + `/api/v1` e envia exatamente os campos `name`, `species`, `breed`, `size`, `birthDate`, `nextVisitAt`, `tutor`, `notes`. A listagem lê `resposta.data` do envelope e usa `meta.total`. O identificador enviado no PUT/DELETE é o `_id`/`id` de 24 hex devolvido pelo DTO. O `includeDeleted=true` alimenta a visão de arquivados do painel.

## Testes

```bash
npm test          # unitários (node:test): query, DTO, zod, ObjectId
npm run test:api  # integração com a API rodando: 30 asserções de contrato
```

## Estrutura

```text
backend/
├── config/env.js            # porta, CORS e escolha do driver
├── controllers/             # HTTP <-> service (envelope e DTO)
├── data/db.js               # leitura/escrita atômica do JSON (fallback)
├── dtos/pet.dto.js          # campos públicos do pet
├── errors/http-error.js
├── lib/prisma.js            # PrismaClient singleton (somente com DATABASE_URL)
├── middleware/              # log, validação zod, 404, erro centralizado
├── models/                  # pets.json.model.js + pets.mongo.model.js + fachada
├── prisma/schema.prisma     # model Pet com @map("_id") @db.ObjectId
├── prisma/seed.mjs
├── routes/                  # /api/v1/pets
├── schemas/pet.schema.js
├── services/pets.service.js
├── tests/
├── server.js
└── .env.example
```
