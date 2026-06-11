# AURA DiMob — Landing Page

Landing page estática premium em **Next.js App Router + Tailwind CSS**, pronta para exportação estática e deploy no **Cloudflare Pages**.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- TypeScript
- Export estático com `output: 'export'`
- Sem backend, sem API Routes, sem banco de dados

## Estrutura

```txt
app/
  layout.tsx
  page.tsx
  globals.css
components/
  Navbar.tsx
  Hero.tsx
  LeadCaptureForm.tsx
  InstitutionalSection.tsx
  BenefitsSection.tsx
  FeaturedProject.tsx
  LocationSection.tsx
  CommercialPhases.tsx
  FinalCTA.tsx
  VipForm.tsx
  Footer.tsx
public/
  images/
    aura-hero-tower.png
    aura-logo.jpg
```

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse:

```txt
http://localhost:3000
```

## Gerar versão estática

```bash
npm run build
```

O Next.js vai gerar a pasta:

```txt
out/
```

## Deploy no Cloudflare Pages

Configuração recomendada:

```txt
Framework preset: Next.js
Build command: npm run build
Build output directory: out
Node.js version: 20
```

O projeto já está com `output: 'export'` em `next.config.mjs`, então não depende de SSR, API routes ou servidor Node.

## Integração futura do formulário

Os formulários estão visuais e funcionais no front-end apenas. Para capturar leads, integrar depois com:

- Formspree
- Resend
- Google Sheets
- Webhook/Make/Zapier
- CRM próprio

Os pontos principais estão nos arquivos:

```txt
components/LeadCaptureForm.tsx
components/VipForm.tsx
```

## Edição rápida

- Cores principais: `tailwind.config.ts`
- Estilos globais e grain/noise: `app/globals.css`
- Texto da hero: `components/Hero.tsx`
- Dados do empreendimento: `components/FeaturedProject.tsx`
- Contatos do rodapé: `components/Footer.tsx`
