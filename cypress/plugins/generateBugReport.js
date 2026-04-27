const fs = require('fs');
const path = require('path');

function generateBugReport(title, testInfo) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const bugDir = path.join(__dirname, '..', 'bug-reports');
  
  try {
    if (!fs.existsSync(bugDir)) {
      fs.mkdirSync(bugDir, { recursive: true });
    }

    const bugContent = `# Bug Report - ServeRest

## ${title}

### Informações do Teste
- **ID do Teste**: ${testInfo.testId || 'N/A'}
- **Tipo de Teste**: ${testInfo.tipoTeste || 'N/A'}
- **Suite de Teste**: ${testInfo.suite || 'N/A'}
- **Nome do Teste**: ${testInfo.testName || 'N/A'}

### Dados do Ambiente
- **URL Base**: ${testInfo.baseUrl || 'N/A'}
- **URL da API**: ${testInfo.apiUrl || 'N/A'}
- **Usuário**: ${testInfo.usuario || 'N/A'}
- **Senha**: ${testInfo.senha || 'N/A'}

### Dados do Erro
- **Status Code**: ${testInfo.statusCode || 'N/A'}
- **Mensagem de Erro**: ${testInfo.errorMessage || 'N/A'}
- **Stack Trace**: ${testInfo.stackTrace || 'N/A'}

### Resposta do Servidor
\`\`\`
${JSON.stringify(testInfo.responseBody, null, 2) || 'N/A'}
\`\`\`

### Data/Hora
- **Data do Bug**: ${new Date().toLocaleString('pt-BR')}

---

*Bug gerado automaticamente pela automação Cypress*
`;

    const fileName = `bug-${timestamp}.md`;
    const filePath = path.join(bugDir, fileName);
    
    fs.writeFileSync(filePath, bugContent);
    
    console.log(`\n📝 Bug report gerado: ${filePath}\n`);
    
    return filePath;
  } catch (error) {
    console.log('\n⚠️  Erro ao gerar bug report:', error.message);
    return null;
  }
}

module.exports = { generateBugReport };