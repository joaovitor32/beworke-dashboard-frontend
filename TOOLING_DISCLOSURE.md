# TOOLING_DISCLOSURE

## Ferramentas utilizadas

- **Cursor IDE** com agente **Cursor Grok 4.5** — assistência na implementação, refatoração e documentação do desafio.
- Autocomplete / IntelliSense do editor.
- Consulta ao Swagger da API pública (`/docs/` e `swagger-ui-init.js`) para validar contratos.

## Partes do projeto com assistência

- Evolução da camada RTK Query (`partners`, `invitations`, sessão, middleware de erros).
- Telas públicas de autenticação (sign-in, sign-up, invite) com React Hook Form + Zod.
- Shells ROOT/PARTNER, widgets administrativos e de partner, composites reutilizáveis.
- Middleware Next.js e `ProfileGate`.
- Cookie de perfil (`Template-profile`) + escopo de pedidos PARTNER por afiliado.
- Testes Vitest/Testing Library (convite, status, permissão, orders).
- README e este arquivo de disclosure.

## Decisões revisadas manualmente

- Mapeamento explícito Partners/PARTNER → `/users` + `platformRole: USER`, conforme Swagger (fonte de verdade do PDF).
- Não inventar endpoints (`/invitations/validate`, `/orders/metrics`, logout HTTP).
- Preservar arquitetura em camadas do template (app → pages → widgets → store).
- Rotas alinhadas ao PDF: `/auth/sign-in`, `/invite`, `/partners`, etc.
- Logout apenas no client (cookie + reset de cache RTK).

## Confirmação

O candidato é responsável por compreender, explicar e modificar todo o código entregue, inclusive trechos gerados com assistência de IA. A solução está preparada para defesa técnica e alteração ao vivo conforme a política do processo seletivo Beworke.
