# PASCOM Santa Luzia

Central de consulta de escalas da Pastoral da Comunicação da Paróquia Santa Luzia, Teixeira de Freitas–BA.

## Primeiro evento
Trezenário de Santa Luzia 2026 — escala de serviço de 29/11 a 13/12, conforme tabela fornecida. Não contém horários, pois não constam na fonte.

## Estrutura
- `index.html`: interface responsiva.
- `css/style.css`: identidade visual.
- `js/app.js`: consulta por nome, visualização geral e cópia.
- `data/trezenario-2026.json`: dados do evento separados da lógica.

Para reutilizar em outra celebração, crie um JSON com o mesmo esquema e ajuste o caminho em `js/app.js`. Para publicar, habilite GitHub Pages em Settings > Pages > Deploy from a branch > main > / (root). Para testar localmente, execute `python -m http.server 8000` na raiz e abra http://localhost:8000.

## Privacidade
Aplicação estática, sem login, sem coleta de dados e sem banco externo. Os dados publicados no repositório são acessíveis ao público; noindex não constitui controle de acesso. Valide a divulgação com a coordenação e retire os dados do evento quando não forem mais necessários. Remover o arquivo não apaga automaticamente o histórico Git.

## Escopo
Ferramenta de consulta; não substitui a escala aprovada pela coordenação. Não é um sistema administrativo de edição online.
