# Guia visual

## Direção

Interface pessoal, sóbria e legível. O destaque deve vir da hierarquia e do estado da tarefa, não de cores gritantes.

## Regras

- Usar a paleta já definida em `src/styles/global.css`.
- Um botão primário por área de ação.
- Ações destrutivas ou de arquivamento usam estado visual próprio e confirmação.
- Estados `carregando`, `erro`, `vazio`, `ativo` e `concluído` devem ser visíveis.
- Texto de interface deve ser direto; não adicionar slogans ou textos decorativos.
- Ícones devem vir de Ionicons e ter `aria-hidden="true"` quando acompanhados de texto.
- Nunca usar emoji ou caracteres Unicode como ícone.

## Menu

O menu usa o catálogo de `src/app/navigation.ts`. Em mobile ele permanece na base e permite rolagem horizontal quando novas opções forem adicionadas. Não reduzir os botões até ficarem ilegíveis.
