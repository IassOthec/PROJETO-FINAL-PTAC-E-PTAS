# PetCare

## Sobre o projeto
O **PetCare** é um sistema de gestão para pet shop, desenvolvido como projeto final das disciplinas **PTAS3** e **PTAC4**. O sistema permite cadastrar, consultar, editar, arquivar e restaurar pets, além de visualizar informações do tutor e acompanhar o próximo retorno/vacina.

## Tecnologias usadas
- **Backend:** Node.js, Express, Prisma, MongoDB Atlas, Zod
- **Frontend:** React 18, Vite, JavaScript, CSS
- **Testes:** Vitest, React Testing Library, testes de API/backend com Node Test
- **Outros:** CORS, dotenv, API REST versionada (`/api/v1`)

## Funcionalidades
- Cadastro de pets com dados do tutor
- Listagem de pets em cards
- Edição e arquivamento de pets (soft delete)
- Restauração de pets arquivados
- Busca/filtro de pets no frontend
- Validação de formulário antes do envio
- Campo de **próximo retorno/vacina** (`nextVisitAt`) com alerta visual no card
- Tratamento de estados de carregamento, erro e lista vazia

## Organização do projeto
```text
.
├── backend/    # API Express, Prisma, validações, serviços e testes
├── frontend/   # Aplicação React/Vite, componentes, hooks e testes
└── README.md   # Documentação do projeto
```

## Como executar

### 1. Instalar dependências (na raiz do projeto)
```bash
npm install
```

### 2. Rodar o backend (terminal 1)
```bash
cd backend
npm run dev
```
- A API sobe em `http://localhost:3000/api/v1`.
- Sem `backend/.env`, o sistema usa o banco local `backend/data/pets.json`.

### 3. Rodar o frontend (terminal 2)
```bash
cd frontend
npm run dev
```
- O site abre em `http://localhost:5173`.

> **Observação:** se for usar MongoDB Atlas, crie `backend/.env` a partir de `.env.example` e execute antes do `npm run dev`: `npm run prisma:generate`, `npm run prisma:push` e `npm run seed`.

## Integrantes
- Marjorie da Silva Santos
- Iasmim Bueno Othechar

## Turma
- Info-6A
