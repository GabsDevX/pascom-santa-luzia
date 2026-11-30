<div align="center">
  <img src="assets/editorial/cover.svg" width="100%" alt="Central PASCOM — Santa Luzia">
  <p>Aplicação web para gestão de escalas, programação e comunicação pastoral.</p>
  <p><a href="https://gabsdevx.github.io/pascom-santa-luzia/"><strong>Acessar aplicação</strong></a> · <a href="#funcionalidades">Funcionalidades</a> · <a href="#arquitetura">Arquitetura</a> · <a href="#manutenção">Manutenção</a></p>
</div>

A implementação inicial foi desenvolvida voluntariamente para o Trezenário de Santa Luzia de 2026, em Teixeira de Freitas, Bahia. O acesso é prioritariamente móvel, sem cadastro ou instalação obrigatória. A adaptação a novos eventos requer atualização dos dados e configurações.

## Funcionalidades

<img src="assets/editorial/modules.svg" width="100%" alt="Início: Central de acesso e orientações do evento.; Escalas: Consulta individual e geral, memorização opcional do integrante e integração com calendários pessoais.; Programação: Navegação por dia, agenda e calendário; celebrações, equipes e barracas.; Doações: Orientações sobre Pix e preparação de mensagens de contribuição.; Convites: Encaminhamento da relação de famílias festeiras ao responsável.; Permutas: Solicitação de substituições, validação de duplicidades e alertas de atividades na mesma data.">

<details>
<summary>Versão textual acessível</summary>

- **Início** — Central de acesso e orientações do evento.
- **Escalas** — Consulta individual e geral, memorização opcional do integrante e integração com calendários pessoais.
- **Programação** — Navegação por dia, agenda e calendário; celebrações, equipes e barracas.
- **Doações** — Orientações sobre Pix e preparação de mensagens de contribuição.
- **Convites** — Encaminhamento da relação de famílias festeiras ao responsável.
- **Permutas** — Solicitação de substituições, validação de duplicidades e alertas de atividades na mesma data.

</details>

### Integrações

<img src="assets/editorial/integrations.svg" width="100%" alt="WhatsApp: Mensagens pré-preenchidas, direcionadas ao responsável de cada módulo e confirmadas pelo usuário.; Google Calendar: Criação de eventos individuais por link direto.; Apple Calendar / iCloud: Assinatura individual da escala publicada em formato iCalendar.; Tela inicial: Manifesto web e ícone próprio para acesso pelo smartphone.">

<details>
<summary>Versão textual acessível</summary>

- **WhatsApp** — Mensagens pré-preenchidas, direcionadas ao responsável de cada módulo e confirmadas pelo usuário.
- **Google Calendar** — Criação de eventos individuais por link direto.
- **Apple Calendar / iCloud** — Assinatura individual da escala publicada em formato iCalendar.
- **Tela inicial** — Manifesto web e ícone próprio para acesso pelo smartphone.

</details>

## Arquitetura

<img src="assets/editorial/architecture.svg" width="100%" alt="Componentes da arquitetura web">

A aplicação utiliza HTML5, CSS3, JavaScript e arquivos JSON, sem backend, banco de dados remoto ou dependências de execução externas. O GitHub Pages hospeda os recursos estáticos.

```mermaid
flowchart TD
    U["Integrante · Smartphone / Desktop"] --> UI["Interface responsiva"]
    UI --> CORE["Núcleo JavaScript"]
    CORE --> DATA["Escalas e programação · JSON"]
    CORE --> WA["WhatsApp · encaminhamento"]
    CORE --> GC["Google Calendar"]
    UI --> IC["Apple Calendar · assinatura ICS"]
    DATA --> GEN["Gerador de calendários"]
    GEN --> IC
```

### Estrutura do código — implementação inicial

<img src="assets/editorial/source.svg" width="100%" alt="index.html: Interface e módulos; css/style.css: Identidade visual e responsividade; js/core-v31.js: Configurações, dados, validação e integrações; js/scale-v31.js: Consulta de escalas; js/central-v30.js: Navegação e formulários; js/calendar-v33.js: Programação diária, agenda e calendário; data/: Fonte de dados do evento; calendarios/: Assinaturas individuais; scripts/: Geração de calendários; tests/: Testes de lógica; manifest.webmanifest: Configuração do atalho web">

<details>
<summary>Versão textual acessível e referências</summary>

- [`index.html`](index.html) — Interface e módulos
- [`css/style.css`](css/style.css) — Identidade visual e responsividade
- [`js/core-v31.js`](js/core-v31.js) — Configurações, dados, validação e integrações
- [`js/scale-v31.js`](js/scale-v31.js) — Consulta de escalas
- [`js/central-v30.js`](js/central-v30.js) — Navegação e formulários
- [`js/calendar-v33.js`](js/calendar-v33.js) — Programação diária, agenda e calendário
- [`data/`](data/) — Fonte de dados do evento
- [`calendarios/`](calendarios/) — Assinaturas individuais
- [`scripts/`](scripts/) — Geração de calendários
- [`tests/`](tests/) — Testes de lógica
- [`manifest.webmanifest`](manifest.webmanifest) — Configuração do atalho web

</details>

## Desenvolvimento

Execute na raiz do repositório:

```bash
python -m http.server 8000
```

Acesse [localhost:8000](http://localhost:8000). Para executar os testes de lógica, com Node.js instalado:

```bash
node tests/core.test.cjs
```

A publicação utiliza a branch `main`, diretório raiz, pelo GitHub Pages.

## Manutenção

A escala é mantida sob controle da coordenação. Solicitações de permuta não modificam automaticamente as atribuições.

1. Confirme a alteração com a coordenação.
2. Atualize [`data/trezenario-2026.json`](data/trezenario-2026.json), incremente `revision` e registre `updatedAt` em ISO 8601.
3. Regenere os calendários individuais:

   ```bash
   node scripts/generate-calendars.cjs
   node tests/core.test.cjs
   ```

4. Publique o JSON e os calendários regenerados no mesmo commit. O gerador mantém feeds antigos sem eventos quando um integrante deixa a escala.

Não altere a revisão da escala em mudanças exclusivamente visuais. Teste os formulários com dados fictícios, sem enviar mensagens reais.

## Limites operacionais e privacidade

- A aplicação requer internet para consultar os dados publicados e não oferece modo offline dedicado. O cache do navegador pode conservar informações anteriores.
- Na implementação inicial, os horários não constam na fonte original; os eventos são de dia inteiro. Alertas de permuta indicam possíveis sobreposições de data, não conflitos comprovados de horário.
- Eventos salvos no Google Calendar não são sincronizados. Assinaturas Apple Calendar dependem da regeneração dos feeds e da frequência de atualização do cliente.
- Não existe armazenamento central de respostas. A memorização do integrante é opcional e local ao navegador.
- Nomes, escalas e contatos publicados são acessíveis publicamente. A diretiva noindex não constitui controle de acesso. Confirme autorização de divulgação, não armazene comprovantes ou dados sensíveis e considere que arquivos removidos permanecem no histórico Git.


---

Desenvolvimento voluntário · [GabsDevX](https://github.com/GabsDevX)
