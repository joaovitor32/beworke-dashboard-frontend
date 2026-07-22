# Dashboard — Desafio Front-End Pleno (Beworke)

Aplicação Next.js 16 + React 19 com HeroUI 3, Tailwind CSS 4, Redux Toolkit e RTK Query, integrada à API pública do desafio.

## 1. Instalação e execução

Requisitos: **Node.js 20+** e **pnpm 10+** (ou npm 10+).

```bash
pnpm install
cp .env.example .env
pnpm dev      # http://localhost:3003
```

Qualidade:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## 2. Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_API_URL` | Base da API (`https://api-front-end-test-production.up.railway.app/`) |
| `NEXT_PUBLIC_APP_URL` | URL do app local (`http://localhost:3003`) |

Veja [`.env.example`](./.env.example).

## 3. Credenciais de teste

Não foram fornecidas credenciais oficiais no material do desafio. Use uma conta ROOT já existente na API ou:

1. Autentique-se como ROOT (se disponível)
2. Gere um convite em **Partners → Convidar Partner**
3. Acesse `/invite`, informe o código e conclua o cadastro em `/auth/sign-up`
4. Faça login em `/auth/sign-in` — o novo usuário entra como **PARTNER** (`platformRole: USER`)

Swagger: https://api-front-end-test-production.up.railway.app/docs/

## 4. Rotas disponíveis

| Rota | Acesso | Finalidade |
|------|--------|------------|
| `/auth/sign-in` | Pública | Login |
| `/auth/sign-up` | Pública | Cadastro com convite |
| `/invite` | Pública | Entrada do código de convite |
| `/forbidden` | Pública | Acesso negado |
| `/` | Autenticada | Dashboard (ROOT ou PARTNER) |
| `/partners` | ROOT | Lista, filtros e convite |
| `/partners/[id]` | ROOT | Detalhes, métricas e status |
| `/orders` | ROOT/PARTNER | Lista com escopo por perfil |
| `/order/[id]` | ROOT/PARTNER | Detalhe do pedido |

## 5. Decisões técnicas

### Mapeamento domínio ↔ Swagger

O PDF fala em Partners/PARTNER; o Swagger expõe `/users` e `platformRole: USER | ROOT | ADMIN`.

| Conceito do produto | Contrato da API |
|---------------------|-----------------|
| Partner | `GET/PUT /users` |
| PARTNER | `platformRole: USER` |
| ROOT (admin) | `platformRole: ROOT \| ADMIN` |
| Criar convite | `POST /users/invite` |
| Cadastro | `POST /users` + `inviteCode` |
| Sessão | `POST /auth/login`, `POST /auth/sessions` |
| Logout | Client-only (cookie + `resetApiState`) |
| Status | `PUT /users/{id}` com `ACTIVE \| INACTIVE \| BANNED` |

Services `partners` e `invitations` são camadas de domínio sobre esses endpoints (RTK Query, sem fetch paralelo).

### Arquitetura

- Rotas finas em `src/app`
- Widgets em `components/widgets/{root,partner}`
- Shells `RootShell` / `PartnerShell` + `ProfileGate`
- Separação ROOT/PARTNER em três camadas (`src/config/access-control.ts`):
  1. **Middleware (cookie)** — token + cookie de perfil; PARTNER em `/partners*` → `/forbidden`
  2. **ProfileGate (perfil)** — gate client após hidratar a sessão
  3. **Escopo de queries** — PARTNER filtra pedidos pelo afiliado (sem fallback para a lista global)
- Métricas derivadas de orders/users (API não possui `/orders/metrics`)

## 6. Limitações conhecidas

- Sem `GET /invitations/validate` — validação de formato na UI; validação real no cadastro
- Sem logout HTTP, `/partners` nativo ou métricas dedicadas
- Status da API usa `BANNED` (não `PENDING`)
- Lista `/users` não garante envelope paginado — paginação complementar no client
- Login com challenge 2FA: mensagem clara; fluxo 2FA completo fora do escopo da API documentada
- Campos como “último acesso” não existem no contrato — não inventados

## 7. Melhorias futuras

- Endpoint de validação de convite e paginação consistente de users
- Fluxo 2FA completo
- Filtros server-side de status/data
- E2E Playwright cobrindo jornada ROOT → convite → cadastro → PARTNER
- Observabilidade (Sentry) no middleware de erros

## 8. Checklist de entrega

- [x] Build
- [x] Lint / typecheck
- [x] `.env.example`
- [x] README
- [x] `TOOLING_DISCLOSURE.md`
- [x] Testes automatizados (≥3)

## Evidência de qualidade

Comandos executados com sucesso na entrega:

```bash
pnpm lint       # 0 errors (warnings pré-existentes/aceitáveis)
pnpm typecheck  # ok
pnpm test       # 185 passed
pnpm build      # ok
```
