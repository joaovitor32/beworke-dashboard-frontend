# Templates

Templates definem a **estrutura macro** da aplicação: app shell, sidebars, navbars e layouts compartilhados entre rotas.

## Localização

```txt
templates/
  app/             → AppShell (orquestra Root/Partner por perfil)
  auth/            → AuthTemplate (card centralizado de autenticação)
  root-shell/      → chrome administrativo (ROOT)
  partner-shell/   → chrome do parceiro (PARTNER)
  profile-gate/    → gate de perfil em pages restritas
```

## Macro structure — App Shell

```mermaid
flowchart TB
  shell[AppShell]
  root[RootShell]
  partner[PartnerShell]
  content[children - pages]

  shell -->|ROOT| root
  shell -->|PARTNER| partner
  root --> content
  partner --> content
```

| Peça               | Arquivo                              | Papel                                              |
| ------------------ | ------------------------------------ | -------------------------------------------------- |
| `AppShell`         | `templates/app/index.tsx`            | Seleciona Root/Partner shell pelo session profile  |
| `RootShell`        | `templates/root-shell/index.tsx`     | Sidebar + navbar ROOT                              |
| `PartnerShell`     | `templates/partner-shell/index.tsx`  | Top nav PARTNER                                    |
| `AuthTemplate`     | `templates/auth/index.tsx`           | Card centrado de autenticação                      |

## Layout orchestration

```tsx
// src/app/(app)/layout.tsx
import { AppShell } from '@/templates/app';

export default function AppLayout({ children }) {
  return <AppShell>{children}</AppShell>;
}
```

- **Uma** responsabilidade por layout group: `(app)`, `(public)`.
- Auth pages vivem sob `(public)/layout.tsx` → `AuthTemplate`; forms em `widgets/auth`.

## Regras

| Permitido                                         | Evitar                                           |
| ------------------------------------------------- | ------------------------------------------------ |
| Widgets de **shell** (user menu futuro)           | Widgets de negócio (tabelas de pedidos)          |
| Config estática (`nav-items`)                     | Fetch de dados de domínio                        |
| `"use client"` no shell (sidebar/nav interativos) | Lógica de autorização pesada (usar proxy/server) |

## Boundaries

- Templates importam **base**, **config**, peças de navegação, session provider.
- Templates **não** importam `pages/`.
- Dados de usuário para navbar vêm de **session provider**, não de RTK Query pesado no template.

## Export

```ts
import { AppShell } from '@/templates/app';
import type { AppShellProps } from '@/templates/app';
```

## Auth layout

```tsx
// src/app/(public)/layout.tsx
import { AuthTemplate } from '@/templates/auth';

export default function AuthLayout({ children }) {
  return <AuthTemplate>{children}</AuthTemplate>;
}
```
