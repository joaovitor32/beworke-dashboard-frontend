# Integrações com a API

Este documento descreve as modificações feitas para integrar o frontend com a API documentada no Swagger (`api-template API`), substituindo dados mockados por chamadas reais via **RTK Query**.

**Base URL da API:** `https://api-front-end-test-production.up.railway.app/`

**Swagger:** `https://api-front-end-test-production.up.railway.app/docs`

---

## Resumo das mudanças

Antes, o projeto era **híbrido**: apenas autenticação usava API; pedidos, funcionários e KPIs vinham de arquivos estáticos em `src/data/`.

Depois das modificações:

| Área | Antes | Depois |
|------|-------|--------|
| Auth | `POST /auth/login` + endpoint de sessão incorreto | `POST /auth/login` + `POST /auth/sessions` |
| Pedidos | Mock em `src/data/orders.ts` | `GET /orders`, `GET /orders/{id}` |
| Funcionários | Mock em `src/data/employees.ts` | `GET /users`, `DELETE /users/{id}` |
| Produtos | Não existia | Serviços prontos (`GET /products`, `PUT /products/users/{id}`) |
| Dashboard (gráficos/KPIs) | Mock em `sales.ts` / `traffic.ts` | **Continua mockado** (sem endpoint no Swagger) |

---

## Arquitetura

```
Componentes (UI)
      ↓ hooks RTK Query
src/store/services/{auth,orders,users,products}/
      ↓ fetch + Bearer token
API (Railway)
      ↓ resposta JSON
Transformers → tipos de UI (Order, Employee, OrderDetail)
```

- **RTK Query** centraliza requisições, cache e invalidação de tags.
- **Transformers** convertem o formato da API para o que os componentes já esperavam.
- **Base query** (`src/store/services/api/base-query.ts`) injeta automaticamente o header `Authorization: Bearer <token>` a partir do cookie de sessão.

---

## Endpoints implementados

### Auth

| Método | Rota | Hook | Uso |
|--------|------|------|-----|
| `POST` | `/auth/login` | `useSignInMutation` | Login |
| `POST` | `/auth/sessions` | `useLazyGetSessionQuery` | Validar sessão ao carregar o app |

**Correção importante:** o endpoint de sessão foi alterado de `/auth/session` para `/auth/sessions`, conforme o Swagger.

O `SessionProvider` chama a sessão quando há token no cookie e, em caso de sucesso, atualiza o Redux via `getSession.matchFulfilled`.

### Orders

| Método | Rota | Hook | Uso na UI |
|--------|------|------|-----------|
| `GET` | `/orders` | `useGetOrdersQuery` | Lista de pedidos, KPIs, paginação |
| `GET` | `/orders/{id}` | `useGetOrderByIdQuery` | Página de detalhe do pedido |
| `PUT` | `/orders/users/{id}` | `useAssociateOrderAffiliateMutation` | Disponível no serviço (sem tela ainda) |

**Query params:** `page`, `pageSize`, `filter` (busca enviada ao backend).

### Users

| Método | Rota | Hook | Uso na UI |
|--------|------|------|-----------|
| `GET` | `/users` | `useGetUsersQuery` | Tabela "All Employees" no dashboard |
| `POST` | `/users` | `useCreateUserMutation` | Serviço pronto |
| `PUT` | `/users/{id}` | `useUpdateUserMutation` | Serviço pronto |
| `DELETE` | `/users/{id}` | `useDeleteUserMutation` | Botão delete na tabela |
| `POST` | `/users/invite` | `useInviteUserMutation` | Serviço pronto |

A tabela de funcionários mapeia usuários da API para o tipo `Employee` via `transformApiUsersToEmployees`.

### Products

| Método | Rota | Hook | Uso na UI |
|--------|------|------|-----------|
| `GET` | `/products` | `useGetProductsQuery` | Serviço pronto |
| `PUT` | `/products/users/{id}` | `useUpdateProductUsersMutation` | Serviço pronto |

Não há tela de produtos no app atualmente; os hooks já podem ser usados em novas páginas.

---

## Transformações de dados

A API retorna valores monetários **em centavos**. O frontend converte com:

```ts
// src/utils/currency.ts
export function centsToUnits(cents: number): number {
  return cents / 100;
}
```

### Pedidos (`src/store/services/orders/orders.transformers.ts`)

| Campo API | Campo na UI |
|-----------|-------------|
| `orderNumber` | `orderId` (com prefixo `#`) |
| `producer.valueGross` (centavos) | `total` (reais/dólares) |
| `paidAt` presente | status `Paid` |
| `paidAt` ausente | status `Pending` |
| `customer.name / email` | objeto `customer` |
| `paymentMethod` | label legível (`PIX`, `Credit Card`, etc.) |
| `customer.address` | bloco `shipping` no detalhe |

> A API não expõe status `Refunded` ou `Failed`. Os filtros correspondentes na UI podem retornar listas vazias.

### Usuários (`src/store/services/users/users.transformers.ts`)

| Campo API | Campo Employee |
|-----------|----------------|
| `code` | `workerId` (com `#`) |
| `platformRole` | `role` |
| `status` | `workerType` |
| `avatar.url` | `avatar` |

---

## Arquivos criados e alterados

### Novos módulos de serviço

```
src/store/services/
├── orders/
│   ├── orders.api.ts
│   ├── orders.types.ts
│   ├── orders.transformers.ts
│   └── orders.transformers.test.ts
├── users/
│   ├── users.api.ts
│   ├── users.types.ts
│   └── users.transformers.ts
└── products/
    ├── products.api.ts
    └── products.types.ts
```

### Arquivos modificados

| Arquivo | Mudança |
|---------|---------|
| `src/store/services/auth/auth.api.ts` | Endpoint de sessão corrigido |
| `src/store/services/auth/auth.types.ts` | Tipos alinhados ao Swagger |
| `src/store/services/api/base-api.ts` | Tags `Users` e `Products` |
| `src/store/root-reducer.ts` | Registro dos novos endpoints |
| `src/store/services/index.ts` | Reexportação de hooks e transformers |
| `src/store/slices/session.slice.ts` | Persiste sessão após `getSession` |
| `src/providers/session-provider.tsx` | Usa `getSession()` sem parâmetro extra |
| `src/data/orders.ts` | Apenas tipos + `STATUS_COLORS` (mock removido) |
| `src/data/employees.ts` | Apenas tipo `Employee` (mock removido) |
| `src/components/widgets/orders/hooks/use-filtered-orders.ts` | Consome `useGetOrdersQuery` |
| `src/components/widgets/orders/orders-table.tsx` | Loading, erro, paginação |
| `src/components/widgets/order-detail/hooks/use-order-detail.ts` | Consome `useGetOrderByIdQuery` |
| `src/components/widgets/employees/employees-table.tsx` | Consome `useGetUsersQuery` + delete |
| `src/hooks/query/features/orders/use-orders-filters.ts` | Paginação na URL |

---

## Variáveis de ambiente

Configure o arquivo `.env` na raiz:

```env
NEXT_PUBLIC_APP_URL=https://api-front-end-test-production.up.railway.app/
NEXT_PUBLIC_API_URL=https://api-front-end-test-production.up.railway.app/
```

Todas as requisições usam `NEXT_PUBLIC_API_URL` como `baseUrl` do RTK Query.

---

## Fluxo de autenticação

```mermaid
sequenceDiagram
  participant UI
  participant RTK as RTK Query
  participant API
  participant Cookie

  UI->>RTK: useSignInMutation({ email, password })
  RTK->>API: POST /auth/login
  API-->>RTK: { token, user }
  RTK->>Cookie: setAuthCookie(token)
  RTK->>UI: redirect /

  Note over UI,API: Próximo carregamento
  UI->>RTK: useLazyGetSessionQuery()
  RTK->>Cookie: getAuthCookie()
  RTK->>API: POST /auth/sessions (Bearer token)
  API-->>RTK: { token, user }
  RTK->>UI: Redux session atualizado
```

---

## O que ainda não usa API

- **Gráfico de vendas** (`SalesPerformanceCard`) → `src/data/sales.ts`
- **Gráfico de tráfego** (`TrafficSourceCard`) → `src/data/traffic.ts`
- **KPIs do dashboard** (`KpiRow`) → `src/data/sales.ts`
- **Dados em** `src/data/analytics.ts` e `src/data/tracker.ts` → definidos, sem uso na UI

Esses recursos não possuem endpoints no Swagger fornecido.

---

## Hooks disponíveis para evolução

Importe tudo de `@/store/services`:

```ts
import {
  useSignInMutation,
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useAssociateOrderAffiliateMutation,
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useInviteUserMutation,
  useGetProductsQuery,
  useUpdateProductUsersMutation,
} from '@/store/services';
```

Próximos passos naturais: telas de cadastro/convite de usuários, gestão de produtos e associação de afiliados a pedidos.

---

## Testes

Foram adicionados/atualizados testes para cobrir:

- Transformers de pedidos (`orders.transformers.test.ts`)
- Tabela de employees com mock do RTK Query
- Slice de sessão com matcher de `getSession`

```bash
pnpm test --run   # 173 testes
```
