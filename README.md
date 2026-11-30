<div align="center">
  <img src="assets/editorial/cover.svg" width="100%" alt="Central PASCOM — Santa Luzia">
  <p>Aplicação web para gestão de escalas, programação e comunicação pastoral.</p>
  <p><a href="https://gabsdevx.github.io/pascom-santa-luzia/"><strong>Acessar aplicação</strong></a> · <a href="#funcionalidades">Funcionalidades</a> · <a href="#arquitetura">Arquitetura</a> · <a href="#manutenção">Manutenção</a></p>
</div>

A implementação inicial foi desenvolvida voluntariamente para o Trezenário de Santa Luzia de 2026, em Teixeira de Freitas, Bahia. O acesso é prioritariamente móvel, sem cadastro ou instalação obrigatória. A adaptação a novos eventos requer atualização dos dados e configurações.

## Funcionalidades

<img src="assets/editorial/features.svg" width="100%" alt="Seis áreas funcionais da aplicação">

<table>
  <tr>
    <td width="50%" valign="top"><strong>Início</strong><br>Central de acesso e orientações do evento.</td>
    <td width="50%" valign="top"><strong>Escalas</strong><br>Consulta individual e geral, memorização opcional do integrante e integração com calendários pessoais.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong>Programação</strong><br>Navegação por dia, agenda e calendário; celebrações, equipes e barracas.</td>
    <td width="50%" valign="top"><strong>Doações</strong><br>Orientações sobre Pix e preparação de mensagens de contribuição.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong>Convites</strong><br>Encaminhamento da relação de famílias festeiras ao responsável.</td>
    <td width="50%" valign="top"><strong>Permutas</strong><br>Solicitação de substituições, validação de duplicidades e alertas de atividades na mesma data.</td>
  </tr>
</table>

### Integrações

<table>
  <tr>
    <td width="50%" valign="top"><strong>WhatsApp</strong><br>Mensagens pré-preenchidas, direcionadas ao responsável de cada módulo e confirmadas pelo usuário.</td>
    <td width="50%" valign="top"><strong>Google Calendar</strong><br>Criação de eventos individuais por link direto.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong>Apple Calendar / iCloud</strong><br>Assinatura individual da escala publicada em formato iCalendar.</td>
    <td width="50%" valign="top"><strong>Tela inicial</strong><br>Manifesto web e ícone próprio para acesso pelo smartphone.</td>
  </tr>
</table>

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

<table>
  <tr>
    <td width="50%" valign="top"><strong><a href="index.html"><code>index.html</code></a></strong><br>Interface e módulos</td>
    <td width="50%" valign="top"><strong><a href="css/style.css"><code>css/style.css</code></a></strong><br>Identidade visual e responsividade</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong><a href="js/core-v31.js"><code>js/core-v31.js</code></a></strong><br>Configurações, dados, validação e integrações</td>
    <td width="50%" valign="top"><strong><a href="js/scale-v31.js"><code>js/scale-v31.js</code></a></strong><br>Consulta de escalas</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong><a href="js/central-v30.js"><code>js/central-v30.js</code></a></strong><br>Navegação e formulários</td>
    <td width="50%" valign="top"><strong><a href="js/calendar-v33.js"><code>js/calendar-v33.js</code></a></strong><br>Programação diária, agenda e calendário</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong><a href="data/"><code>data/</code></a></strong><br>Fonte de dados do evento</td>
    <td width="50%" valign="top"><strong><a href="calendarios/"><code>calendarios/</code></a></strong><br>Assinaturas individuais</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong><a href="scripts/"><code>scripts/</code></a></strong><br>Geração de calendários</td>
    <td width="50%" valign="top"><strong><a href="tests/"><code>tests/</code></a></strong><br>Testes de lógica</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><strong><a href="manifest.webmanifest"><code>manifest.webmanifest</code></a></strong><br>Configuração do atalho web</td>
    <td width="50%"></td>
  </tr>
</table>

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
