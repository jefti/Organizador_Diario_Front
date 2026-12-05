# Guia de CSS responsivo

- Começar pelo layout fluido; usar `max-width` apenas para limitar leitura.
- Todo item flex/grid que pode encolher deve ter `min-width: 0`.
- Não usar `100vw` em containers internos; preferir `width: 100%`.
- Não criar margens negativas para corrigir alinhamento.
- Não esconder overflow horizontal para mascarar um componente quebrado; identificar o elemento que ultrapassa a viewport.
- Componentes devem controlar seu próprio CSS em arquivos próximos.
- CSS global fica restrito a reset, tokens, tipografia, controles básicos e estados comuns.
- Breakpoints devem responder a conteúdo, não a modelos específicos de aparelho.
- Testar no mínimo em 375px, 430px, 768px e desktop.
- Botões de toque devem ter pelo menos 44px de altura no mobile.
- Usar `env(safe-area-inset-bottom)` apenas em elementos fixos de borda.
