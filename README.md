# ServeRest Cypress Tests

Projeto de automação de testes E2E (Frontend) e API para a aplicação ServeRest, utilizando Cypress.

## Contato

- **Autor**: Hebrom Chaves de Souza
- **Email**: hebromsouza@gmail.com
- **LinkedIn**: [https://www.linkedin.com/in/hebrom-c-s/](https://www.linkedin.com/in/hebrom-c-s/)

---

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── API/                          # Testes de API REST
│   │   ├── usuarios-api.cy.js       # Testes de usuários (POST/GET/DELETE)
│   │   └── loja-api.cy.js           # Testes de produtos e carrinhos
│   └── frontend/
│       ├── cenarios-fluxos.cy.js      # Cenários principais (fluxos admin e usuário)
│       ├── admin/                  # Testes área administrativa
│       ├── usuario/               # Testes usuário comum
│       └── acesso/                # Testes controle de acesso
├── elements/                      # Seletores centralizados
│   ├── AdminHomeElements.js
│   ├── AdminUsuarioElements.js
│   ├── AdminProdutoElements.js
│   ├── CadastroElements.js
│   └── LoginElements.js
├── factories/                     # Geração de dados
│   ├── usuarioFactory.js          # Dados de usuário (faker-br + fallback)
│   └── produtoFactory.js        # Dados de produto
├── pages/                        # Page Objects
│   ├── AdminPage.js
│   ├── CadastroPage.js
│   ├── HomePage.js
│   └── LoginPage.js
├── support/
│   ├── commands.js               # Custom Commands (API + Frontend)
│   ├── routes.js                 # Rotas centralizadas
│   ├── messages.js             # Mensagens do sistema
│   └── e2e.js                  # Configurações globais
└── videos/                      # Vídeos das execuções
```

---

## Instalação

```bash
npm install
```

---

## Como Executar os Testes

### Testes E2E (Frontend)
```bash
npm run test:e2e
```

### Testes de API
```bash
npm run test:API
```

### Todos os Testes
```bash
npm run test:all
```

### Modo Interativo (abrir Cypress)
```bash
npm run cy:open
```

---

## Como Gerar Relatórios

### Relatório Mochawesome (com vídeo e imagens)
```bash
# 1. Rodar os testes com reporter mochawesome
npm run test:e2e

# 2. Gerar HTML
npm run report:mochawesome

# 3. Abrir no browser
npm run report:serve
# Acesse: http://127.0.0.1:8080/cypress/reports/html/.jsons/mochawesome.html
```

### Relatório Simples (JUnit XML)
```bash
npm run test:e2e -- --reporter junit --reporter-options "mochaFile=cypress/results/junit-results.xml"
```

---

## Testes Existentes no Projeto

### Testes API (`cypress/e2e/API/`)

| ID | Teste | Descrição |
|----|------|----------|
| TC027 | deve criar um usuário com sucesso | Cria usuário via POST /usuarios e valida 201 |
| TC028 | deve autenticar usuário válido e retorna token | Cria usuário, faz login e valida token Bearer |
| TC029 | deve impedir login com senha inválida | Valida login com senha errada retorna 401 |
| TC030 | deve cadastrar um produto com sucesso | Cria produto com admin e valida 201 |
| TC031 | deve listar produtos e validar contrato | GET /produtos valida estrutura do array |
| TC032 | deve criar carrinho e cancelar compra | Cria produto, adiciona ao carrinho e cancela |

### Testes Frontend E2E (`cypress/e2e/frontend/`)

| ID | Teste | Descrição |
|----|------|----------|
| TC010 | deve cadastrar um novo usuário comum com sucesso | Cadastra via formulário e valida mensagem |
| TC011 | deve realizar login com usuário válido | Cria via API, faz login no frontend |
| TC012 | deve validar erro ao tentar cadastrar sem e-mail | Valida campos obrigatórios |
| TC033 | Login admin redireciona para /admin/home | Admin redirecionado corretamente |
| TC034 | Admin cadastra usuário e valida na listagem | Cadastra e valida na lista |
| TC035 | Admin cadastra produto e valida na listagem | Cadastra produto admin |
| TC036 | Login usuário comum redireciona para /home | Usuário comum vai para /home |
| TC037 | Usuário comum pesquisa produto e adiciona à lista | Busca e adiciona produto |
| TC038 | Usuário comum limpa lista de compras | Limpa lista com sucesso |

---

## Bugs Encontrados

O projeto possui um sistema de registro de bugs em `BUGS/`.

### Bug Registrado: Funcionalidade de Editar Indisponível

**Evidências e Detalhes**: See `BUGS/BUGS.md`

---

## Pipelines CI/CD

O projeto inclui configurações para:

### GitHub Actions
Local: `.github/workflows/cypress.yml`

### GitLab CI
Local: `.gitlab-ci.yml`

### Azure DevOps
Local: `azure-pipelines/`

### Jenkins
Local: `Jenkinsfile`

---

## Variáveis de Ambiente

Configuradas em `cypress.config.js`:

| Variável | Valor Padrão |
|----------|-------------|
| baseUrl | https://front.serverest.dev |
| apiUrl | https://serverest.dev |

---

## Padrões Aplicados

- **Page Objects**: Separação de lógica de página em classes reutilizáveis
- **Elements**: Centralização de seletores em arquivos dedicados
- **Factories**: Geração de massa de dados dinâmica com faker-br (fallback Date.now())
- **Custom Commands**: Reutilização de chamadas API
- **Routes**: Centralização de rotas frontend e API
- **Messages**: Centralização de mensagens do sistema
- **cypress-plugin-api**: Plugin para visualização de chamadas API no Cypress
- **cypress-mochawesome-reporter**: Relatórios HTML com screenshots e vídeos