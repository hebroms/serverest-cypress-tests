# Bug Report - ServeRest

## Bug: Funcionalidade de Editar Indisponível

### Descrição do Bug
Não é possível editar usuários ou produtos através da área administrativa do ServeRest.

### Localização
- **Módulo**: ADMIN
- **Funcionalidades Afetadas**:
  1. ADMIN > Listar Usuários > Lista dos Usuários
  2. ADMIN > Listar Produtos > Lista dos Produtos

### Comportamento Observado
Ao acessar as listas de usuários ou produtos através do menu administrativo, os botões de editar (edit) não estão funcionais. O usuário admin não consegue modificar dados de usuários ou produtos cadastrados.

### Cenários de Teste Afetados
- Não foi possível validar a edição de usuários administrativos
- Não foi possível validar a edição de produtos cadastrados

### Impacto
- Usuários administradores não conseguem atualizar informações de usuários existentes
- Usuários administradores não conseguem atualizar informações de produtos cadastrados

### Prioridade
**MÉDIA:**
- Usuários administradores  devem atualizar informações de usuários existentes
- Usuários administradores devem atualizar informações de produtos cadastrados

### Ambiente
- **URL Base**: https://front.serverest.dev
- **API**: https://serverest.dev

### Evidências
- Botão de edição não visível/não funcional nas listas
- Não há opção de editar nas ações da tabela
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)

### Possível Causa
- Funcionalidade não implementada no frontend
- Botão de editar removido ou desabilitado
- API de edição não conectada ao frontend