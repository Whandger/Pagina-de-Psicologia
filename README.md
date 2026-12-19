# Página de Psicologia — Eduarda Priebe (CRP 07/43941)

Landing page profissional desenvolvida com **Vite**, **React**, **TypeScript** e **CSS modular** para apresentação e agendamento de serviços de psicoterapia online orientada pela psicanálise.

## Deploy

https://eduarda-priebe.vercel.app/

## Tecnologias Utilizadas

- **Vite**: Build tool moderna e servidor de desenvolvimento ultrarrápido.
- **React + TypeScript**: Componentização modular, tipagem estática e dados centralizados.
- **CSS Modular (Design Tokens)**: Paleta editorial acolhedora em HSL, tipografia (*Cormorant Garamond* + *Plus Jakarta Sans*), layout totalmente responsivo (mobile e desktop) e suporte a acessibilidade (`prefers-reduced-motion`, navegação por teclado, landmarks semânticos).
- **Assets Otimizados (WebP)**: Imagens locais otimizadas empacotadas pelo Vite, eliminando dependência de links externos quebráveis.

## Estrutura do Projeto

```text
Pagina-de-Psicologia/
├── public/
│   ├── logo.png                  # Logotipo principal e favicon ativo
│   └── logo-white.png            # Logotipo claro para rodapé escuro e aba inativa
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── eduarda-hero.webp     # Retrato de estúdio (Hero)
│   │       ├── eduarda-sobre.webp    # Retrato natural (Sobre mim)
│   │       └── terapia-online.webp   # Fotografia editorial (Psicoterapia online)
│   ├── components/
│   │   ├── FloatingWhatsApp.tsx      # Botão flutuante de contato rápido
│   │   ├── Icons.tsx                 # Biblioteca unificada de ícones SVG
│   │   ├── Reveal.tsx                # Animação de entrada via IntersectionObserver
│   │   └── SectionHeader.tsx         # Cabeçalho editorial reutilizável
│   ├── data/
│   │   └── content.ts                # Textos, contatos, demandas e FAQ centralizados
│   ├── hooks/
│   │   └── useDynamicFavicon.ts      # Alternância do favicon ao trocar de aba
│   ├── sections/
│   │   ├── Header.tsx                # Barra fixa responsiva com drawer mobile
│   │   ├── Hero.tsx                  # Apresentação principal e CTAs
│   │   ├── Topics.tsx                # Demandas acolhidas na psicoterapia
│   │   ├── OnlineTherapy.tsx         # Como funciona a psicoterapia online
│   │   ├── About.tsx                 # Trajetória e abordagem clínica
│   │   ├── Faq.tsx                   # Perguntas frequentes interativas
│   │   ├── ContactCta.tsx            # Chamada final para agendamento
│   │   └── Footer.tsx                # Rodapé institucional e contatos
│   ├── styles/
│   │   ├── tokens.css                # Tokens de cor, tipografia, espaçamento e sombras
│   │   └── global.css                # Reset, textura sutil, botões e animações
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/Whandger/Pagina-de-Psicologia.git
cd Pagina-de-Psicologia

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

## Scripts Disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento local do Vite.
- `npm run build` — valida tipos TypeScript (`tsc -b`) e gera o bundle de produção em `dist/`.
- `npm run preview` — pré-visualiza localmente o build de produção.
- `npm run lint` — executa o ESLint em todo o projeto.
