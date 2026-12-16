# RH Orienta

Trilha de orientações do RH para gestores da Império Móveis e Eletro, em formato de episódios.

**Site no ar:** https://rh-orienta.portal-admissao-imperio.workers.dev

## Episódios
1. Como receber um novo colaborador na equipe?
2. Banco do Brasil e seu salário
3. Useflow: o que é e como acessar

## Como é feito
- HTML e CSS puros, sem framework, para que qualquer pessoa (ou qualquer IA) consiga editar.
- Visual inspirado no estilo iOS: barra de vidro fosco, cartões arredondados, animações ao rolar a página.
- `rh.css` e `premium.css` concentram o visual compartilhado; `rh.js` cria a barra superior e as animações.
- Hospedado no Cloudflare Workers (arquivos estáticos).

> Nesta versão pública, os contatos reais da equipe foram trocados por dados de exemplo.