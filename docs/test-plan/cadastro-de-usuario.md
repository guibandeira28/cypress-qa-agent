# Plano de Teste  

**Sistema:** https://front.serverest.dev/cadastrarusuarios  

**Versão:** 1.0.0  

**Data:** 08/04/2026  

**Responsável:** QA Lead – *[Nome do QA Lead]*  

---  

## 1. Objetivo  

Garantir que a funcionalidade de **Cadastro de Usuários** atenda aos requisitos funcionais e não‑funcionais, permitindo que novos usuários sejam registrados com sucesso e que todas as validações de campos obrigatórios sejam corretamente aplicadas.  

## 2. Escopo  

| **Incluído** | **Excluído** |
|--------------|--------------|
| • Fluxo de cadastro de usuário (frontend). | • Integrações de backend que não impactam a UI (ex.: envio de e‑mail de boas‑vindas). |
| • Validação de campos (nome, e‑mail, senha). | • Testes de performance de carga acima de 100 usuários simultâneos. |
| • Testes de usabilidade básica (layout, mensagens). | • Testes de segurança avançada (pentest, OWASP). |
| • Testes em navegadores Chrome, Firefox e Edge (versões LTS). | • Testes em dispositivos móveis (fora do escopo da sprint atual). |

## 3. Estratégia de Testes  

1. **Abordagem de Teste:**  
   - **Teste de caixa‑preta** baseado nos requisitos e nas histórias de usuário.  
   - **Teste exploratório** para identificar comportamentos inesperados.  

2. **Níveis de Teste:**  
   - **Teste de Unidade** – já coberto pela equipe de desenvolvimento.  
   - **Teste de Integração** – verificação de comunicação entre frontend e API de cadastro.  
   - **Teste de Sistema** – foco deste plano (funcionalidade completa).  

3. **Automação:**  
   - Scripts automatizados com **Cypress** para os cenários críticos (cadastro bem‑sucedido e validações de campos).  
   - Execução diária em pipeline CI/CD.  

4. **Teste Manual:**  
   - Execução de casos de teste de regressão e de usabilidade em cada build de release.  

5. **Critérios de Prioridade:**  
   - **Alta** – Cenário de cadastro bem‑sucedido e validações de campos obrigatórios.  
   - **Média** – Testes de compatibilidade de navegador e layout.  

## 4. Tipos de Teste  

| Tipo de Teste | Descrição | Ferramentas |
|---------------|-----------|-------------|
| **Funcional** | Verifica se o fluxo de cadastro funciona conforme especificado. | Cypress, Postman (para validar respostas da API) |
| **Validação de Dados** | Confirma que as regras de negócio (formato de e‑mail, força da senha) são aplicadas. | Cypress |
| **Usabilidade** | Avalia clareza das mensagens de erro e consistência visual. | Checklist de usabilidade |
| **Compatibilidade** | Testa o comportamento em Chrome 118, Firefox 119, Edge 119 (Windows 10). | BrowserStack (se necessário) |
| **Segurança Básica** | Verifica se a senha não é exibida em texto plano e se há proteção contra injeção de script simples. | OWASP ZAP (varredura rápida) |
| **Regressão** | Garante que alterações não quebrem funcionalidades já validadas. | Cypress (suite de regressão) |

## 5. Ambiente de Teste  

| **Componente** | **Versão / Configuração** |
|----------------|---------------------------|
| **Aplicação** | Frontend hospedado em `https://front.serverest.dev` (ambiente de homologação). |
| **API** | `https://api.serverest.dev` (versão 1.2). |
| **Navegadores** | Chrome 118, Firefox 119, Edge 119 (Windows 10). |
| **Sistema Operacional** | Windows 10 (64‑bit). |
| **Ferramentas** | Cypress 13, Node 20, Postman 10, GitHub Actions (CI). |
| **Banco de Dados** | PostgreSQL 13 (dados de teste isolados, resetados antes de cada execução). |
| **Rede** | Conexão de internet corporativa com latência < 30 ms. |

## 6. Critérios de Entrada  

| Item | Condição |
|------|----------|
| **Requisitos** | Documentos de requisitos e histórias de usuário aprovados e disponíveis no JIRA. |
| **Ambiente** | Ambiente de homologação configurado e com base de dados de teste limpa. |
| **Build** | Versão da aplicação implantada com tag `release/1.0.0`. |
| **Test Data** | Dados de teste (e‑mails, senhas) criados e validados. |
| **Recursos** | Equipe de QA alocada (2 analistas, 1 automação). |
| **Ferramentas** | Cypress configurado e pipeline CI pronto para execução. |

## 7. Critérios de Saída  

| Item | Condição |
|------|----------|
| **Cobertura** | ≥ 95 % de cobertura dos casos de teste planejados. |
| **Defeitos críticos** | 0 (zero) defeitos críticos ou bloqueadores abertos. |
| **Defeitos de alta prioridade** | ≤ 1 aberto, com plano de correção definido. |
| **Relatórios** | Relatório de execução e matriz de rastreabilidade entregues. |
| **Aprovação** | Aprovação formal do Product Owner e do Tech Lead. |
| **Ambiente** | Dados de teste limpos e ambiente restaurado ao estado baseline. |

## 8. Riscos  

| Risco | Impacto | Probabilidade | Mitigação |
|-------|---------|----------------|-----------|
| **Instabilidade da API** | Falha nos testes de integração. | Média | Mock da API em ambiente de teste; fallback para ambiente de staging. |
| **Dados de teste colidem** (e‑mail já cadastrado) | Testes de cadastro bem‑sucedido falham. | Baixa | Gerar e‑mails únicos via timestamp (`guibandeira_${ts}@mail.com`). |
| **Alteração de UI sem comunicação** | Quebra de scripts automatizados. | Média | Revisão de pull‑requests e comunicação constante com devs. |
| **Limitações de licença do BrowserStack** | Impossibilidade de testar em todos os navegadores. | Baixa | Priorizar navegadores críticos (Chrome, Firefox). |
| **Tempo de entrega apertado** | Redução de cobertura de teste. | Alta | Priorizar casos críticos e usar automação para acelerar regressão. |

## 9. Cronograma  

| **Atividade** | **Responsável** | **Início** | **Término** | **Duração** |
|---------------|----------------|------------|-------------|-------------|
| Preparação do ambiente de teste | Infra/QA | 08/04/2026 | 09/04/2026 | 2 dias |
| Criação dos casos de teste (manual + automatizado) | Analista QA | 10/04/2026 | 12/04/2026 | 3 dias |
| Desenvolvimento dos scripts Cypress | Eng. Automação | 13/04/2026 | 15/04/2026 | 3 dias |
| Execução de testes manuais (Cenário 1 & 2) | Analista QA | 16/04/2026 | 17/04/2026 | 2 dias |
| Execução de automação (CI) | Eng. Automação | 16/04/2026 | 18/04/2026 | 3 dias |
| Análise de resultados & reporte de defeitos | QA Lead | 19/04/2026 | 20/04/2026 | 2 dias |
| Reteste / regressão (após correções) | Analista QA | 21/04/2026 | 22/04/2026 | 2 dias |
| Revisão final & aprovação | PO / Tech Lead | 23/04/2026 | 24/04/2026 | 2 dias |
| **Entrega do Plano de Teste** | QA Lead | 08/04/2026 | 08/04/2026 | 0 dia |

> **Observação:** O cronograma acima considera um sprint de duas semanas. Ajustes poderão ser realizados conforme a velocidade da equipe e a ocorrência de bloqueios.

---  

## 10. Casos de Teste (Exemplo)

| **TC ID** | **Título** | **Pré‑condição** | **Passos** | **Resultado Esperado** | **Prioridade** |
|-----------|------------|------------------|------------|------------------------|----------------|
| TC001 | Cadastro com sucesso – Dados válidos | Navegador aberto na página de cadastro | 1. Preencher **Nome** = *Guilherme Bandeira* <br>2. Preencher **E‑mail** = *guibandeira28@gmail.com* <br>3. Preencher **Senha** = *@Admin123* <br>4. Clicar em **Cadastrar** | Mensagem de sucesso “Usuário criado com sucesso!” e redirecionamento para a lista de usuários. | Alta |
| TC002 | Validação de campo obrigatório – Nome vazio | Navegador aberto na página de cadastro | 1. Deixar **Nome** em branco <br>2. Preencher **E‑mail** e **Senha** com valores válidos <br>3. Clicar em **Cadastrar** | Exibição da mensagem “O campo nome é obrigatório”. Nenhum usuário é criado. | Alta |
| TC003 | Validação de campo obrigatório – E‑mail vazio | Navegador aberto na página de cadastro | 1. Preencher **Nome** válido <br>2. Deixar **E‑mail** em branco <br>3. Preencher **Senha** válida <br>4. Clicar em **Cadastrar** | Mensagem “O campo email é obrigatório”. Nenhum usuário é criado. | Alta |
| TC004 | Validação de campo obrigatório – Senha vazia | Navegador aberto na página de cadastro | 1. Preencher **Nome** e **E‑mail** válidos <br>2. Deixar **Senha** em branco <br>3. Clicar em **Cadastrar** | Mensagem “O campo senha é obrigatório”. Nenhum usuário é criado. | Alta |
| TC005 | Formato de e‑mail inválido | Navegador aberto na página de cadastro | 1. Preencher **Nome** válido <br>2. Preencher **E‑mail** = *invalid-email* <br>3. Preencher **Senha** válida <br>4. Clicar em **Cadastrar** | Mensagem “Formato de email inválido”. Nenhum usuário é criado. | Média |
| TC006 | Força da senha – menos de 8 caracteres | Navegador aberto na página de cadastro | 1. Preencher **Nome** e **E‑mail** válidos <br>2. Preencher **Senha** = *@Adm12* <br>3. Clicar em **Cadastrar** | Mensagem “A senha deve ter no mínimo 8 caracteres”. Nenhum usuário é criado. | Média |

> **Obs.:** Todos os casos acima são implementados em scripts Cypress (`cypress/integration/cadastro.spec.js`) e também documentados em planilha de rastreabilidade (JIRA Xray).

---  

## 11. Aprovações  

| **Nome** | **Cargo** | **Assinatura** | **Data** |
|----------|-----------|----------------|----------|
| *[Nome do QA Lead]* | QA Lead |  | 08/04/2026 |
| *[Nome do PO]* | Product Owner |  |  |
| *[Nome do Tech Lead]* | Tech Lead |  |  |

---  

*Este Plano de Teste foi elaborado de acordo com as melhores práticas de QA e está alinhado aos objetivos de qualidade da organização.*