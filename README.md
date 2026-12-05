# Organizador Diário — Frontend

Frontend React/Vite para uso no celular ou computador.

## Arquitetura

```text
src/
├── app/              # composição e sessão da aplicação
├── components/       # componentes reutilizáveis e CSS próprio
├── constants/        # valores fixos da interface
├── pages/             # Login e Dashboard, com CSS separado
├── services/          # comunicação HTTP com a API
├── styles/            # estilos globais
├── types/             # contratos de dados
└── utils/             # funções auxiliares
```

## Desenvolvimento

Copie `.env.example` para `.env`, confira `VITE_API_URL=http://localhost:3333`, rode `npm install` e depois `npm run dev`.

O app sempre começa validando `/auth/me`; sem sessão, a única tela exibida é o login. Não existe fluxo de cadastro no frontend.

## Documentação para evolução

- [Arquitetura](docs/ARCHITECTURE.md)
- [Guia visual](docs/VISUAL-GUIDE.md)
- [Guia de CSS responsivo](docs/CSS-GUIDE.md)
- [Guia de mudanças](docs/CHANGE-GUIDE.md)

## Deploy no Vercel

Importe este repositório, deixe o framework como Vite e configure `VITE_API_URL` com a URL pública da API no Render. O build é `npm run build` e o diretório de saída é `dist`.
