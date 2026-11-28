# Central PASCOM — Santa Luzia

Aplicação estática para consulta de escalas e organização do Trezenário de 2026. [Acessar](https://gabsdevx.github.io/pascom-santa-luzia/).

## Versão 3.3
- Escala individual e geral, visualização diária com seletor horizontal no celular, agenda e calendário responsivo, doações, convites e permutas.
- Formulários geram mensagens para WhatsApp; convites vão ao responsável pelos festeiros, doações e permutas à coordenação. O usuário confirma o envio no WhatsApp. Não há armazenamento central de respostas.
- Google Calendar: link direto para cada dia, com evento preenchido para confirmação. Eventos salvos não são sincronizados. Apple Calendar/iCloud: assinatura webcal individual, de leitura, atualizada conforme a consulta do cliente ao feed publicado.
- Memorização opcional do nome apenas no navegador; desmarcar remove o registro local.
- Validação de duplicidade de atribuições em permutas e avisos de outras atividades no mesmo dia, não de conflito de horário comprovado. A coordenação valida antes de atualizar a escala.
- Manifesto web e orientação para adicionar à tela inicial. Sem service worker/offline, para evitar servir escalas antigas; acesso à internet necessário.

## Estrutura ativa
- index.html e css/style.css: interface responsiva.
- js/core-v31.js: carregamento compartilhado dos dados, configuração de contatos, regras de permuta e exportação.
- js/scale-v31.js: consulta individual e geral.
- js/central-v30.js: navegação e formulários.
- js/calendar-v33.js: calendário e agenda.
- data/trezenario-2026.json: escala oficial, revision e updatedAt.
- data/central-2026.json: programação e alimentos.
- manifest.webmanifest e assets/app-icon.svg: identidade para atalho.

## Atualização da escala
Edite exclusivamente as atribuições confirmadas em data/trezenario-2026.json, incremente revision e atualize updatedAt com timestamp ISO 8601 da alteração. Não altere o carimbo quando a mudança for somente visual. Consulte a coordenação em caso de dúvida. Os horários não constam na fonte original. Os 15 dias incluem a escala de 29/11 e a procissão de 13/12.

Após cada alteração da escala, execute `node scripts/generate-calendars.cjs` e inclua os arquivos `calendarios/*.ics` atualizados no mesmo commit. O script mantém feeds antigos sem eventos quando um integrante deixa a escala. A atualização em calendários assinados depende da frequência de consulta do aplicativo.

## Desenvolvimento
Execute python -m http.server 8000 na raiz e acesse http://localhost:8000. Para publicar, GitHub Pages usa main / (root). Teste os três formulários sem enviar dados reais e confira os destinatários. O teste automatizado de lógica pode ser executado com node tests/core.test.cjs.

## Privacidade
Sem login ou banco de dados. Nomes, escalas e contatos publicados estão acessíveis publicamente; noindex não é controle de acesso. As mensagens não são gravadas no site; o WhatsApp recebe os dados quando o usuário escolhe enviar. Confirme a autorização para divulgar os contatos e retire dados quando não forem mais necessários. Arquivos retirados continuam no histórico Git. Não use a aplicação para armazenar comprovantes ou dados sensíveis.
