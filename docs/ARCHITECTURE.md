# Arquitetura do frontend

## Organização

- `src/app`: composição da aplicação e navegação global.
- `src/pages`: telas completas, uma pasta por tela.
- `src/components`: componentes reutilizáveis, cada um com TSX e CSS próprios.
- `src/services`: comunicação com a API e autenticação.
- `src/types`: contratos TypeScript compartilhados.
- `src/utils`: funções puras, como datas.
- `src/styles`: regras globais e tokens visuais.

## Navegação

As opções do menu ficam em `src/app/navigation.ts`. Para criar uma nova tela:

1. Criar a página em `src/pages/NomePage/`.
2. Adicionar o tipo da página e o item em `navigation.ts`.
3. Renderizar a página em `src/app/App.tsx`.
4. Passar a mesma página para `AppMenu` através de `onNavigate`.
5. Validar desktop, 375px e 430px antes de alterar o layout existente.

O menu não deve conter regras específicas de cada tela. Ele apenas lista a configuração e dispara navegação.

## Dados e API

Páginas usam `services/api.ts`; não fazer `fetch` diretamente dentro de componentes genéricos. Toda chamada precisa tratar carregamento, erro e sessão expirada.
