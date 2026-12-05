# Saborella — Cardápio digital

Versão revisada para hospedagem estática tradicional por HTTPS. O arquivo de entrada é `index.html`.

## Estrutura

- `index.html`: página principal, metadados de busca e dados estruturados.
- `style.css`: estilos do cardápio.
- `app.js`: catálogo, sacola, cadastro local, pagamento e acompanhamento.
- `install-app.js`: instalação PWA.
- `banner.js`: reprodução dos vídeos.
- `assets/`: imagens e vídeos.
- `manifest.webmanifest`, `sw.js`, ícones: instalação e cache offline.
- `admin.html`: redirecionamento para o painel administrativo protegido, mantido no servidor de pedidos.

## Publicar

1. Extraia o ZIP do GitHub. Envie o conteúdo da pasta extraída (incluindo `assets/` e arquivos de configuração) para a raiz pública do domínio.
2. Configure HTTPS. Em Apache com mod_headers e mod_deflate habilitados, o arquivo `.htaccess` aplica cabeçalhos e compressão de texto. Em outros servidores, configure os equivalentes.
3. O servidor de pedidos permanece em https://saborella-cardapio.chalkypanda27.chatgpt.site. Antes de usar outro domínio público, adicione **sua origem HTTPS exata**, sem barra final nem caminho, à variável de ambiente `CUSTOMER_MENU_ORIGINS` do servidor (lista separada por vírgulas). O domínio GitHub Pages já está autorizado.
4. Para troca de domínio, atualize as URLs canonical e Open Graph, o JSON-LD e o sitemap. Não publique chaves privadas, dados de clientes ou senhas no diretório público.
5. Teste um pedido, o acompanhamento e a localização no novo domínio.

O painel usa API e banco de dados gerenciados no servidor atual. A hospedagem estática serve o cardápio e mantém essa integração. Para migrar também o painel e o banco para outro servidor será necessário adaptar o runtime e o armazenamento.

Endereço público atual: https://cmattiello2014-spec.github.io/saborella-cardapio/
