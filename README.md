# PetAmigo – Landing page de petshop

Landing page institucional de um petshop (banho e tosa, veterinário, hotelzinho e loja), construída com [Next.js](https://nextjs.org) (App Router). É um site de página única, em português (pt-BR), com seções de apresentação, serviços, sobre e contato com chamada para WhatsApp.

> Estado atual: site estático e sem backend. Banco de dados, autenticação e formulários ainda não foram implementados.

## Seções da página

| Seção | Componente | Descrição |
|-------|------------|-----------|
| Cabeçalho | `components/petshop/header.tsx` | Navegação por âncoras (Serviços, Sobre, Contato) |
| Hero | `components/petshop/hero.tsx` | Chamada principal |
| Serviços | `components/petshop/services.tsx` | Banho e tosa, Veterinário, Hotelzinho e Loja |
| Sobre | `components/petshop/about.tsx` | Apresentação do petshop |
| Contato | `components/petshop/contact.tsx` | Endereço, horário, telefone e botão de WhatsApp |
| Rodapé | `components/petshop/footer.tsx` | Rodapé do site |

A página é composta em `app/page.tsx`. Todos os componentes são Server Components.

## Tech Stack

| Tecnologia | Versão |
|------------|--------|
| Next.js (App Router, Turbopack) | 16.4.5 |
| React / React DOM | 19.3.0 |
| TypeScript | ^5 |
| Tailwind CSS | ^4 (via `@tailwindcss/turbopack`) |
| ESLint + `eslint-config-next` | ^9 / 16.4.5 |
| Fonte | Geist Sans e Geist Mono (`next/font/google`) |

**Planejado (definido em `CLAUDE.md`, ainda não instalado):** shadcn/ui, React Hook Form, Zod, Supabase e Stripe.

## Pré-requisitos

- Node.js compatível com Next.js 16 (veja `engines` em `node_modules/next/package.json`)
- npm

## Primeiros passos

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). As alterações são refletidas automaticamente.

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
├── layout.tsx        # Layout raiz (fontes Geist, metadata, lang="pt-BR")
├── page.tsx          # Composição da landing page
├── globals.css       # Tailwind + tokens de tema (claro/escuro)
└── favicon.ico
components/
└── petshop/          # Seções da página (header, hero, services, about, contact, footer)
public/               # Assets estáticos
next.config.ts        # cacheComponents, partialPrefetching, regra Turbopack p/ Tailwind
eslint.config.mjs     # Configuração do ESLint
AGENTS.md             # Aviso para agentes: consultar node_modules/next/dist/docs/
CLAUDE.md             # Convenções do projeto
```

## Tema

`app/globals.css` define as cores da marca (`brand`, `brand-dark`, `brand-soft`) e `background`/`foreground`, com variação automática para modo escuro via `prefers-color-scheme`. Elas ficam disponíveis como classes Tailwind (`bg-brand`, `text-foreground` etc.) por meio de `@theme inline`.

## Personalização

- **Contato:** endereço, horário, telefone e número do WhatsApp (`whatsappUrl`) estão em `components/petshop/contact.tsx`. Os valores atuais são fictícios e devem ser substituídos.
- **Serviços:** edite o array `services` em `components/petshop/services.tsx`.
- **SEO:** `title` e `description` ficam em `app/layout.tsx`.
- **Assets:** `public/` ainda contém os SVGs do template do `create-next-app`, que podem ser removidos.

## Convenções

Resumo; os detalhes estão em [`CLAUDE.md`](./CLAUDE.md).

- Server Components por padrão; `'use client'` apenas com hooks, eventos ou APIs do browser.
- Mutações via Server Actions; nunca acessar o banco direto em Client Components.
- Sem `any` explícito (use `unknown` + type guard); apenas ES modules.
- Somente Tailwind para estilos; novos design tokens antes do uso.
- Arquivos em kebab-case, componentes em PascalCase.
- Variáveis `NEXT_PUBLIC_*` só para valores seguros no client; segredos apenas no server.
- Branches: `feat/`, `fix/`, `chore/`. Commits em inglês, no imperativo.
- Após uma série de mudanças, rode `npm run type-check && npm run lint`.

## Próximos passos sugeridos

- Trocar os dados de contato fictícios pelos reais.
- Adicionar formulário de agendamento (React Hook Form + Zod + Server Action).
- Integrar Supabase (autenticação e dados) e, se houver venda online, Stripe.
- Criar `.env.example` ao introduzir variáveis de ambiente.
- Adicionar um framework de testes e o script `test`.

## Saiba mais

- [Documentação do Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
