# PetCare Front — PTAC4

Painel **React 18 + Vite** para gestão de pets e tutores. Consome a API do PTAS3 em `http://localhost:3000/api/v1/pets` — mesmo tema, sem adaptação de campos.

## Rodar

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm test          # Vitest + React Testing Library
npm run build     # gera dist/
```

Variável de ambiente opcional (`.env`, baseada em `.env.example`):

```env
VITE_API_URL=http://localhost:3000
```

O helper já acrescenta `/api/v1` à URL.

## Estrutura

```text
frontend/src/
├── api.js                    # único fetch: baseUrl, ApiError, apiGet/Post/Put/Delete
├── App.jsx                   # estado da tela, filtros e ações de CRUD
├── main.jsx
├── components/
│   ├── Icones.jsx            # SVGs locais (sem libs de UI)
│   ├── PetCard.jsx           # cartão com os campos do pet
│   ├── PetFormModal.jsx      # formulário controlado: criar e editar
│   ├── PetsTable/ArchivedList, Sidebar, Topbar, modais, estados...
│   └── *.test.jsx            # testes RTL (sem rede)
├── hooks/usePets.js          # GET inicial com AbortController + mutações por estado
├── services/pets.api.js      # rotas do recurso e extração de data/meta
├── styles/global.css
├── test/setup.js             # @testing-library/jest-dom
└── utils/
    ├── filtros.js            # filtrarPets (função pura)
    ├── validacao.js          # validarPet (função pura, lança em valor inválido)
    ├── format.js             # formatações puras
    └── pets.test.js          # 9 testes Vitest (inclui toThrow)
```

## Fluxos

- **Listar (RF01):** `useEffect` chama `listarPets` com `signal` do `AbortController`; `AbortError` é ignorado. Estados `loading`, `error` e lista vazia são renderizados. O envelope é lido em `services/pets.api.js` (`const itens = resposta.data`).
- **Criar/editar (RF02/RF03):** o mesmo `PetFormModal` alterna entre POST e PUT. Após a resposta, o hook usa `map`/spread para atualizar o estado — **sem refazer o GET**.
- **Excluir/restaurar (RF04/soft delete):** DELETE 204 remove do estado com `filter`; `POST /:id/restore` atualiza com `map`.
- **Buscar (RF05):** `filtrarPets` roda em memória, sem nova requisição, e normaliza acentos/caixa.
- **Validar (RF06):** `validarPet` roda antes de montar o payload; com erros, a API nunca é chamada.
- **Helper (RF07):** nenhum `fetch` fora de `src/api.js`; mensagens de erro por status centralizadas em `mensagemPorStatus`.

## Testes

`npm test` executa 13 testes: 9 de funções puras (incluindo `toThrow`), 2 de componente `PetCard` e 2 do formulário com `render`/`screen`/`fireEvent`. Nenhum teste depende de rede.

## Dependências

Apenas React, React DOM e as ferramentas de teste permitidas (`vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`) — todas de teste em `devDependencies`. Ícones são SVG próprios em `src/components/Icones.jsx`.
