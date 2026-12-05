# Guia para mudanças

## Antes de alterar

1. Identificar a tela e o componente responsável.
2. Conferir se já existe regra global que resolve o problema.
3. Verificar o comportamento em desktop e mobile.
4. Confirmar se a mudança altera contrato da API ou apenas apresentação.

## Depois de alterar

- Rodar `npm run build`.
- Testar a interação principal manualmente.
- Testar largura de 375px e 430px.
- Conferir que não existem glyphs Unicode usados como ícones.
- Conferir que não há `console.log` com dados de sistema, usuário ou resposta da API.
- Registrar a mudança no pull request/commit somente depois de aprovação do proprietário.

## Não fazer

- Não fazer commit ou push sem aprovação explícita.
- Não colocar regra de tela dentro de `AppMenu`.
- Não duplicar cores, breakpoints ou estilos de botão sem motivo.
- Não resolver overflow com `overflow: hidden` antes de descobrir a causa.
- Não adicionar dependência visual sem necessidade e sem validar o tamanho do bundle.
