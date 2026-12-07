# Padrão administrativo ClickFood — referência Saborella

Referência aprovada: painel Saborella, versão 22 (05/12/2026).

- Pedidos online e locais, alertas, filtro por canal, comanda de cozinha sem valores, impressão na aceitação, etiqueta de entrega na saída, cobrança/troco/cartão/PIX conforme pagamento.
- Identificação do produto em linhas separadas; número do pedido discreto no rodapé.
- Fechamento de mesa: lista de contas abertas, quantidade de pedidos, total, detalhe dos clientes, pagamento e fechamento transacional.
- Relatório mensal protegido pela credencial já cadastrada; não exibir dados de vendas sem autorização.
- Acompanhamento pelo cliente e agradecimento somente após confirmação do servidor.

Os módulos `table.js` e `monthly.js` são referências de interface; dependem das funções `el`, `$`, `api`, `post`, `money`, `today` e `refresh` do painel e de rotas autenticadas compatíveis. Adaptar autenticação, CSS, catálogo e contrato de dados de cada estabelecimento, sem copiar configuração, credenciais, data de reset ou banco da Saborella. Não resetar históricos. Testar antes de publicar. Lu Silva Sushi está excluída da migração atual.

Sites estáticos precisam de backend próprio e armazenamento isolado antes de habilitar pedidos administrativos.
