---
name: ux-interacoes-web
description: Revisa e implementa interações, estados de componentes e animações em sites. Use ao criar ou editar navegação, botões, links, banners clicáveis, diálogos ou carrosséis, e em auditorias de UX que envolvam feedback visual ou movimento.
---

# Interações e movimento na web

1. Abra a página e percorra as tarefas principais com mouse, teclado e toque. Verifique onde faltam respostas visuais, onde a animação compete com a ação e quais elementos parecem interativos sem serem.
2. Para cada controle alterado, defina repouso, foco, pressionado e, quando aplicável, desativado, ocupado ou selecionado. Use hover como reforço para ponteiros compatíveis. Mantenha alvo e layout estáveis. Informe o resultado da ação por texto ou estado sem depender apenas de cor ou movimento.
3. Consulte [os 19 princípios](references/principios.md) e escolha os que melhoram a tarefa. Reuse as cores e padrões do site. Faça o destaque mais forte apontar para a ação prioritária. Preserve opções existentes de velocidade, pausa e acessibilidade.
4. Em CSS, prefira propriedades específicas e use transições curtas para os controles. Teste mouse sem movimentos involuntários sobre alvos vizinhos, toque sem hover e foco visível sem mudanças de layout. Use `prefers-reduced-motion` para suprimir o movimento decorativo e manter o feedback instantâneo.
5. Verifique no navegador real o fluxo principal, a navegação por teclado e pelo menos um viewport estreito. Para diálogos, confirme Escape, saída pelo botão e foco de retorno. Para menus fixos, confira a visibilidade da seção após navegar por uma âncora. Para carrosséis, teste toque, controles, pausa e leitura em movimento reduzido.

## Aplicação no site da Dra. Marcella

Use a paleta verde-água e as tipografias do site. Destaque cursos e agendamentos pelo feedback do banner e da chamada. Mantenha o balanço configurado de quatro segundos e seis graus nos botões fora do cabeçalho e do rodapé. Preserve a compra desativada enquanto faltar o link oficial e o estado da seção de depoimentos enquanto faltar conteúdo aprovado.
