# projeto-1

Aplicação web construída com [Next.js](https://nextjs.org) (App Router). O projeto está em estágio inicial: ainda contém a página padrão do `create-next-app` e nenhuma funcionalidade de negócio.

## Tech Stack

**Instalado atualmente**

| Tecnologia | Versão |
|------------|--------|
| Next.js (App Router, Turbopack) | 16.4.5 |
| React / React DOM | 19.3.0 |
| TypeScript | ^5 |
| Tailwind CSS | ^4 (via `@tailwindcss/turbopack`) |
| ESLint + `eslint-config-next` | ^9 / 16.4.5 |
| Fonte | Geist Sans e Geist Mono (`next/font/google`) |

**Planejado (definido em `CLAUDE.md`, ainda não instalado)**: shadcn/ui, React Hook Form, Zod, Supabase e Stripe.

## Pré-requisitos

- Node.js compatível com Next.js 16 (a versão mínima exata está em `node_modules/next/package.json`, campo `engines`)
- npm

## Primeiros passos

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página é editada em `app/page.tsx` e atualiza automaticamente.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (porta 3000) |
| `npm run build` | Build de produção |
| `npm run start` | Executa o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run type-check` | Verificação de tipos (`tsc --noEmit`) |

Ainda não há script de testes.

## Estrutura

```
app/
├── layout.tsx     # Layout raiz (fontes Geist, metadata)
├── page.tsx       # Página inicial (template padrão)
├── globals.css    # Tailwind + tokens de tema (claro/escuro)
└── favicon.ico
public/            # Assets estáticos (SVGs do template)
next.config.ts     # cacheComponents, partialPrefetching, regra Turbopack p/ Tailwind
eslint.config.mjs  # Configuração do ESLint
AGENTS.md          # Aviso para agentes: consultar node_modules/next/dist/docs/
CLAUDE.md          # Convenções do projeto
```

### Configuração do Next.js

`next.config.ts` habilita `cacheComponents` e `partialPrefetching`, além de uma regra do Turbopack que processa arquivos `.css` com `@tailwindcss/turbopack`.

### Tema

`app/globals.css` define as variáveis `--background` e `--foreground`, com variação automática para modo escuro via `prefers-color-scheme`, e as expõe ao Tailwind em `@theme inline`.

## Convenções

Resumo; os detalhes estão em [`CLAUDE.md`](./CLAUDE.md).

- Server Components por padrão; `'use client'` apenas com hooks, eventos ou APIs do browser.
- Mutações via Server Actions em `actions/`; nunca acessar o banco direto em Client Components.
- Sem `any` explícito (use `unknown` + type guard); apenas ES modules.
- Somente Tailwind para estilos; novos design tokens antes do uso.
- Arquivos em kebab-case, componentes em PascalCase.
- Variáveis `NEXT_PUBLIC_*` só para valores seguros no client; segredos apenas no server.
- Branches: `feat/`, `fix/`, `chore/`. Commits em inglês, no imperativo.
- Após uma série de mudanças, rode `npm run type-check && npm run lint`.

## Próximos passos sugeridos

- Substituir a página padrão em `app/page.tsx` e atualizar `title`/`description` em `app/layout.tsx` (ainda "Create Next App").
- Ajustar `lang="en"` em `app/layout.tsx` se o conteúdo for em português.
- Criar `.env.example` ao introduzir variáveis de ambiente.
- Instalar as dependências planejadas (shadcn/ui, React Hook Form, Zod, Supabase) conforme necessário.
- Adicionar um framework de testes e o script `test`.

## Saiba mais

- [Documentação do Next.js](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Tailwind CSS](https://tailwindcss.com/docs)
