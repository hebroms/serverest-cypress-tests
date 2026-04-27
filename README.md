# ServeRest Cypress Tests

Projeto de automação com Cypress e JavaScript para testes E2E frontend e API da aplicação ServeRest.

## Instalação

```bash
npm install
```

## Abrir Cypress

```bash
npm run cy:open
```

## Executar todos os testes

```bash
npm run cy:run
```

## Executar apenas frontend

```bash
npm run test:e2e
```

## Executar apenas API

```bash
npm run test:api
```

## Padrões aplicados

 - Page Object para testes frontend.
 - Custom Commands para reutilização de chamadas API.
 - Massa de dados dinâmica com Date.now().
 - Separação entre testes frontend e API.
 - Assertivas claras de status code, mensagens e propriedades obrigatórias.
 - failOnStatusCode: false em testes negativos.

