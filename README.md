<div align="center">
  <img src="assets/editorial/cover.svg" width="100%" alt="Central PASCOM — Santa Luzia">
  <p>Aplicação web para gestão de escalas, programação e comunicação pastoral.</p>
  <p><a href="https://gabsdevx.github.io/pascom-santa-luzia/"><strong>Acessar aplicação ↗</strong></a> &nbsp; · &nbsp; <a href="docs/MAINTENANCE.md">Manutenção</a></p>
</div>

## Funcionalidades

<img src="assets/editorial/features.svg" width="100%" alt="Escalas individuais e coletivas; programação e calendário; solicitações de permuta; doações; convites; integração com calendários e WhatsApp.">

## Arquitetura

<img src="assets/editorial/architecture.svg" width="100%" alt="HTML, CSS e JavaScript consultam arquivos JSON e encaminham ações para WhatsApp e Google Calendar. Calendários ICS são gerados por script. Hospedagem GitHub Pages.">

Aplicação responsiva, sem backend ou banco de dados remoto. A implementação inicial atende ao Trezenário de Santa Luzia de 2026; novos eventos exigem adaptação dos dados e das configurações.

## Desenvolvimento

```bash
python -m http.server 8000
node tests/core.test.cjs
```

[Prévia local](http://localhost:8000) · [Estrutura e manutenção](docs/MAINTENANCE.md)

## Privacidade

Sem cadastro. Nomes, escalas e contatos publicados são públicos. As solicitações são encaminhadas pelo usuário via serviços externos; não há armazenamento central de respostas. Consulte os [limites operacionais](docs/MAINTENANCE.md#limites-operacionais-e-privacidade).

---

Desenvolvimento voluntário · [GabsDevX](https://github.com/GabsDevX)
