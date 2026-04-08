# Plano de Testes – Sistema de Login  
**Aplicação:** https://the-internet.herokuapp.com/login  

---

## Sumário

| CT ID   | Título                                 | Tipo       | Prioridade |
|---------|----------------------------------------|------------|------------|
| CT-001  | Login com usuário válido               | Funcional  | Alta       |
| CT-002  | Login com senha inválida               | Negativo   | Alta       |
| CT-003  | Login com usuário inexistente          | Negativo   | Média      |
| CT-004  | Campo **Username** vazio               | Negativo   | Média      |
| CT-005  | Campo **Password** vazio               | Negativo   | Média      |
| CT-006  | Ambos os campos vazios                 | Negativo   | Baixa      |
| CT-007  | Verificação de mensagens de erro       | Usabilidade| Média      |
| CT-008  | Verificação de logout após login       | Funcional  | Alta       |
| CT-009  | Persistência de sessão (cookie)        | Funcional  | Média      |

> **Observação:** Todos os casos foram criados considerando a versão atual da aplicação (v2024). Caso haja alterações na UI, os passos deverão ser revisados.

---

## CT-001 – Login com usuário válido

**Pré‑condições:**  
- O usuário **tomsmith** está cadastrado com a senha **SuperSecretPassword!**.  
- O navegador está na página de login (`/login`).  

**Passos:**  
1. No campo **Username**, digitar `tomsmith`.  
2. No campo **Password**, digitar `SuperSecretPassword!`.  
3. Clicar no botão **Login**.  

**Resultado Esperado:**  
- O usuário é redirecionado para a página `/secure`.  
- É exibida a mensagem verde **“You logged into a secure area!”**.  
- O cabeçalho da página mostra **Secure Area**.  

**Prioridade:** Alta  
**Tipo:** Funcional  

---

## CT-002 – Login com senha inválida

**Pré‑condições:**  
- Usuário **tomsmith** cadastrado com senha correta `SuperSecretPassword!`.  
- Navegador na página de login.  

**Passos:**  
1. Preencher **Username** com `tomsmith`.  
2. Preencher **Password** com `WrongPassword`.  
3. Clicar em **Login**.  

**Resultado Esperado:**  
- O usuário permanece na página de login.  
- Mensagem de erro vermelha **“Your password is invalid!”** é exibida.  
- O campo **Password** continua vazio (não há preenchimento automático).  

**Prioridade:** Alta  
**Tipo:** Negativo  

---

## CT-003 – Login com usuário inexistente

**Pré‑condições:**  
- Navegador na página de login.  

**Passos:**  
1. Digitar `invalidUser` no campo **Username**.  
2. Digitar `anyPassword` no campo **Password**.  
3. Clicar em **Login**.  

**Resultado Esperado:**  
- Mensagem de erro vermelha **“Your username is invalid!”** é exibida.  
- O usuário permanece na tela de login.  

**Prioridade:** Média  
**Tipo:** Negativo  

---

## CT-004 – Campo **Username** vazio

**Pré‑condições:**  
- Navegador na página de login.  

**Passos:**  
1. Deixar o campo **Username** em branco.  
2. Preencher **Password** com `SuperSecretPassword!`.  
3. Clicar em **Login**.  

**Resultado Esperado:**  
- Mensagem de erro vermelha **“Your username is invalid!”** (ou “Username is required”) é exibida.  
- O foco do cursor permanece no campo **Username**.  

**Prioridade:** Média  
**Tipo:** Negativo  

---

## CT-005 – Campo **Password** vazio

**Pré‑condições:**  
- Navegador na página de login.  

**Passos:**  
1. Digitar `tomsmith` no campo **Username**.  
2. Deixar o campo **Password** em branco.  
3. Clicar em **Login**.  

**Resultado Esperado:**  
- Mensagem de erro vermelha **“Your password is invalid!”** (ou “Password is required”) é exibida.  
- O foco do cursor permanece no campo **Password**.  

**Prioridade:** Média  
**Tipo:** Negativo  

---

## CT-006 – Ambos os campos vazios

**Pré‑condições:**  
- Navegador na página de login.  

**Passos:**  
1. Garantir que **Username** e **Password** estejam vazios.  
2. Clicar em **Login**.  

**Resultado Esperado:**  
- Mensagem de erro vermelha indicando que o usuário é inválido (a aplicação exibe a mesma mensagem de “username invalid”).  
- Nenhum redirecionamento ocorre.  

**Prioridade:** Baixa  
**Tipo:** Negativo  

---

## CT-007 – Verificação de mensagens de erro (usabilidade)

**Pré‑condições:**  
- Usuário na página de login.  

**Passos:**  
1. Executar os casos CT‑002, CT‑003, CT‑004, CT‑005 e CT‑006.  
2. Para cada tentativa falha, observar:  
   - Cor da mensagem (vermelha).  
   - Texto completo da mensagem.  
   - Ícone de “X” para fechar a mensagem.  

**Resultado Esperado:**  
- Todas as mensagens de erro seguem o padrão visual da aplicação (texto em **red**, com ícone de “X”).  
- O usuário pode fechar a mensagem clicando no “X”.  

**Prioridade:** Média  
**Tipo:** Usabilidade  

---

## CT-008 – Logout após login bem‑sucedido

**Pré‑condições:**  
- Login realizado com sucesso (CT‑001).  

**Passos:**  
1. Na página **Secure Area**, clicar no link **Logout**.  

**Resultado Esperado:**  
- O usuário é redirecionado novamente para a página `/login`.  
- Mensagem verde **“You logged out of the secure area!”** é exibida.  

**Prioridade:** Alta  
**Tipo:** Funcional  

---

## CT-009 – Persistência de sessão (cookie)

**Pré‑condições:**  
- Login bem‑sucedido (CT‑001).  

**Passos:**  
1. Após o login, abrir as ferramentas de desenvolvedor (F12) e observar o cookie `rack.session`.  
2. Fechar o navegador sem fazer logout.  
3. Reabrir o navegador e acessar diretamente a URL `/secure`.  

**Resultado Esperado:**  
- O usuário **não** permanece autenticado (redirecionado para `/login`).  
- O cookie de sessão foi invalidado ao fechar o navegador, confirmando que a aplicação não mantém sessão persistente.  

**Prioridade:** Média  
**Tipo:** Funcional  

---

# Considerações Finais

- Todos os casos devem ser executados em **Chrome**, **Firefox** e **Edge** nas versões mais recentes, para garantir cobertura cross‑browser.  
- Os testes de segurança (ex.: injeção de script nos campos) são recomendados como próximos passos, mas não fazem parte deste escopo funcional.  
- Os resultados devem ser registrados em planilha de rastreamento com campos: **CT ID**, **Data**, **Executado por**, **Status (Pass/Fail)**, **Observações** e **Anexos (screenshots)**.  

---  

*Documento gerado por:* **Analista de Testes QA Sênior**  
*Data:* 08/04/2026  
*Revisão:* 1.0   (última atualização)