# Servidor de Relatório - Mochawesome

Para visualizar o relatório com vídeo e imagens:

```bash
# Gerar relatório HTML
npm run report:mochawesome

# Iniciar servidor
npm run report:serve
```

Acesse: http://127.0.0.1:8080/cypress/reports/html/.jsons/mochawesome.html

O servidor will stay open. Pressione CTRL+C para parar.

---

## Relatório Simples (sem servidor)

```bash
npm run test:e2e
npm run report:junit
```

Este gera um HTML simples em `cypress/results/report.html`.