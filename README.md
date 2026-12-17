# Sistema de Gestão de Chamados

Aplicação full-stack de gestão de chamados (avaliação A1 de Desenvolvimento de Software Visual), composta por uma Minimal API em **C# / .NET 8** com **Entity Framework Core** e **SQLite**, integrada a um front-end em **React + TypeScript**.

## Tecnologias

- **Back-end:** C#, .NET 8, ASP.NET Core Minimal API, Entity Framework Core (8.0.6), SQLite
- **Front-end:** React 18, TypeScript, Vite, React Router DOM, Axios

## Estrutura do Projeto

- `API/API.sln` — Solução .NET
- `API/API/` — Minimal API (`Program.cs`, `Models/Chamado.cs`, `Models/AppDataContext.cs`, `Tests/chamado.http`)
- `API/front/` — Aplicação React + Vite (`src/App.tsx`, `src/models/`, `src/pages/chamado/`)

## Endpoints da API (`http://localhost:5000`)

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` | Retorno simples de identificação da API |
| `GET` | `/api/chamado/listar` | Lista todos os chamados cadastrados (`404` se não houver registros) |
| `POST` | `/api/chamado/cadastrar` | Cadastra um novo chamado (`{ "descricao": "..." }`) com status inicial `"Aberto"` |
| `PATCH` | `/api/chamado/alterar/{id}` | Avança o status do chamado (`"Aberto"` → `"Em atendimento"` → `"Resolvido"`) |
| `GET` | `/api/chamado/naoresolvidos` | Lista chamados com status `"Aberto"` ou `"Em atendimento"` |
| `GET` | `/api/chamado/resolvidos` | Lista chamados com status `"Resolvido"` |

## Rotas do Front-end

- `/` e `/pages/chamado/listar` — Listagem de chamados
- `/pages/chamado/cadastrar` — Cadastro de novo chamado
- `/pages/chamado/alterar` — Alteração de status de chamado
- `/pages/chamado/naoresolvidos` — Chamados não resolvidos
- `/pages/chamado/resolvidos` — Chamados resolvidos

## Como Executar Localmente

### Back-end (.NET 8)

```bash
cd API/API
dotnet restore
dotnet run
```

O banco SQLite (`MatheusUrban.db`) é criado automaticamente na inicialização via `EnsureCreated()` com registros iniciais de exemplo, e a API escuta em `http://localhost:5000`.

### Front-end (React + Vite)

```bash
cd API/front
npm install
npm run dev
```
