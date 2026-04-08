# Plano de Testes – Cadastro de Usuários  
**Sistema:** https://front.serverest.dev/cadastrarusuarios  

---

## Índice

| ID | Título | Tipo | Prioridade |
|----|--------|------|------------|
| CT-001 | Cadastro com sucesso – Dados válidos | Funcional | Alta |
| CT-002 | Campo **Nome** obrigatório | Negativo | Alta |
| CT-003 | Campo **Email** obrigatório | Negativo | Alta |
| CT-004 | Campo **Senha** obrigatório | Negativo | Alta |
| CT-005 | Validação de formato de **Email** inválido | Negativo | Média |
| CT-006 | Senha que não atende à política de segurança | Negativo | Média |
| CT-007 | Tentativa de cadastro com **e‑mail já existente** | Negativo | Alta |
| CT-008 | Limite máximo de caracteres no campo **Nome** | Funcional | Baixa |
| CT-009 | Navegação de retorno ao login a partir da tela de cadastro | Usabilidade | Baixa |
| CT-010 | Mensagens de erro consistentes e acessíveis (ARIA) | Usabilidade | Média |

---

## CT-001 – Cadastro com sucesso – Dados válidos

**Pré‑condições:**  
- O usuário está na página de cadastro (`/cadastrarusuarios`).  
- Não há nenhum usuário cadastrado com o e‑mail **guibandeira28@gmail.com**.

**Passos:**  
1. Preencher o campo **Nome** com `Guilherme Bandeira`.  
2. Preencher o campo **Email** com `guibandeira28@gmail.com`.  
3. Preencher o campo **Senha** com `@Admin123`.  
4. Clicar no botão **Cadastrar**.

**Resultado Esperado:**  
- O sistema exibe a mensagem de sucesso: *“Cadastro realizado com sucesso”* (ou equivalente).  
- O usuário é redirecionado automaticamente para a tela de login.  
- O novo usuário aparece listado na API `/usuarios` (verificação via request GET).

**Prioridade:** Alta  
**Tipo:** Funcional  

---

## CT-002 – Campo **Nome** obrigatório

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Deixar o campo **Nome** vazio.  
2. Preencher **Email** com `test@example.com`.  
3. Preencher **Senha** com `@Admin123`.  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- O botão **Cadastrar** permanece desabilitado **OU** aparece mensagem de erro próximo ao campo: *“Nome é obrigatório”*.  
- Nenhum request de cadastro é enviado ao backend.

**Prioridade:** Alta  
**Tipo:** Negativo  

---

## CT-003 – Campo **Email** obrigatório

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Preencher **Nome** com `Teste`.  
2. Deixar **Email** vazio.  
3. Preencher **Senha** com `@Admin123`.  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- Mensagem de erro: *“Email é obrigatório”* ou botão **Cadastrar** desabilitado.  
- Não ocorre chamada ao endpoint de cadastro.

**Prioridade:** Alta  
**Tipo:** Negativo  

---

## CT-004 – Campo **Senha** obrigatório

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Preencher **Nome** com `Teste`.  
2. Preencher **Email** com `test@example.com`.  
3. Deixar **Senha** vazia.  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- Mensagem de erro: *“Senha é obrigatória”* ou botão **Cadastrar** desabilitado.  
- Nenhum request de cadastro é disparado.

**Prioridade:** Alta  
**Tipo:** Negativo  

---

## CT-005 – Validação de formato de **Email** inválido

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Preencher **Nome** com `Teste`.  
2. Preencher **Email** com `email-invalido`.  
3. Preencher **Senha** com `@Admin123`.  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- Mensagem de erro em tempo real ou após submissão: *“Formato de e‑mail inválido”*.  
- Botão **Cadastrar** permanece desabilitado ou a requisição não é enviada.

**Prioridade:** Média  
**Tipo:** Negativo  

---

## CT-006 – Senha que não atende à política de segurança

**Critério de política (conforme especificação):**  
- Mínimo 8 caracteres.  
- Pelo menos 1 letra maiúscula, 1 letra minúscula, 1 número e 1 caractere especial.

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Preencher **Nome** com `Teste`.  
2. Preencher **Email** com `test@example.com`.  
3. Preencher **Senha** com `admin123` (sem caractere especial e sem letra maiúscula).  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- Mensagem de erro: *“Senha deve conter ao menos 8 caracteres, incluindo letra maiúscula, minúscula, número e símbolo”*.  
- Botão **Cadastrar** desabilitado ou a requisição é bloqueada.

**Prioridade:** Média  
**Tipo:** Negativo  

---

## CT-007 – Tentativa de cadastro com **e‑mail já existente**

**Pré‑condições:**  
- Usuário já cadastrado com e‑mail `guibandeira28@gmail.com`.  
- Usuário na página de cadastro.

**Passos:**  
1. Preencher **Nome** com `Outro Nome`.  
2. Preencher **Email** com `guibandeira28@gmail.com`.  
3. Preencher **Senha** com `@Admin123`.  
4. Clicar em **Cadastrar**.

**Resultado Esperado:**  
- Mensagem de erro proveniente do backend: *“Este e‑mail já está cadastrado”* (ou código 409).  
- O formulário permanece na tela de cadastro, permitindo correção.

**Prioridade:** Alta  
**Tipo:** Negativo  

---

## CT-008 – Limite máximo de caracteres no campo **Nome**

**Especificação:** Campo Nome aceita até 50 caracteres.

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Inserir no campo **Nome** uma string com 51 caracteres (ex.: `A` repetido 51 vezes).  
2. Preencher **Email** e **Senha** com valores válidos.  
3. Tentar submeter o formulário.

**Resultado Esperado:**  
- O campo impede a digitação após 50 caracteres **OU** exibe mensagem: *“Nome pode conter no máximo 50 caracteres”*.  
- Submissão não é permitida.

**Prioridade:** Baixa  
**Tipo:** Funcional  

---

## CT-009 – Navegação de retorno ao login a partir da tela de cadastro

**Pré‑condições:**  
- Usuário na página de cadastro.

**Passos:**  
1. Clicar no link ou botão **Já tenho conta / Login** (localizado abaixo do formulário).  

**Resultado Esperado:**  
- O sistema redireciona o usuário para a página de login (`/login`).  
- O URL da barra de endereços corresponde ao endpoint de login.  
- Não há perda de estado ou mensagens de erro inesperadas.

**Prioridade:** Baixa  
**Tipo:** Usabilidade  

---

## CT-010 – Mensagens de erro consistentes e acessíveis (ARIA)

**Objetivo:** Verificar se as mensagens de validação são anunciadas por leitores de tela.

**Pré‑condições:**  
- Ferramenta de acessibilidade (ex.: NVDA, VoiceOver) habilitada.  
- Usuário na página de cadastro.

**Passos:**  
1. Deixar **Nome** vazio, preencher **Email** e **Senha** com valores válidos.  
2. Submeter o formulário.  
3. Observar a leitura da mensagem de erro pelo leitor de tela.  

**Resultado Esperado:**  
- Cada mensagem de erro possui atributo `role="alert"` ou `aria-live="assertive"` e é lida imediatamente.  
- O foco é movido para o primeiro campo com erro.  

**Prioridade:** Média  
**Tipo:** Usabilidade  

---

# Considerações Gerais

- **Ambiente de Teste:** Navegadores Chrome (última versão), Firefox e Edge; resolução 1366×768.  
- **Dados de Teste:** Utilizar e‑mails temporários (ex.: `+` no Gmail) para evitar colisões.  
- **Critério de Saída:** Todos os casos acima devem ser executados com sucesso (resultado esperado atingido) antes da liberação da funcionalidade de cadastro.  

---  

*Documento gerado em 08/04/2026 por Analista de Testes QA Sênior.*