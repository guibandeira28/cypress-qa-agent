# Plano de Teste  

**Sistema:** [The Internet – Login](https://the-internet.herokuapp.com/login)  

**Versão:** 1.0 (Web)  
**Data:** 08/04/2026  
**Responsável:** QA Lead – *[Nome do QA Lead]*  

---  

## 1. Objetivo  

Garantir que o fluxo de autenticação da aplicação **The Internet – Login** atenda aos requisitos funcionais e não‑funcionais, validando:

1. Login bem‑sucedido com credenciais corretas.  
2. Tratamento adequado de senha inválida.  
3. Validação de campos obrigatórios (e‑mail/username e senha).  

O objetivo final é assegurar que o usuário possa acessar o sistema de forma segura e que mensagens de erro sejam claras e consistentes.

---  

## 2. Escopo  

| **Incluído** | **Excluído** |
|--------------|--------------|
| • Testes funcionais do formulário de login (campos, botões, mensagens). | • Testes de performance (carga, stress). |
| • Validação de mensagens de erro e sucesso. | • Testes de segurança avançada (pen‑test, SQL injection). |
| • Testes de compatibilidade em navegadores Chrome, Firefox e Edge (versões atuais). | • Testes de API (não há API pública neste módulo). |
| • Testes de usabilidade básica (layout, foco, tab order). | • Testes de integração com outros módulos da aplicação. |

---  

## 3. Estratégia de Testes  

1. **Abordagem:**  
   - **Teste de caixa preta** baseado nos requisitos de negócio e nas especificações da UI.  
   - **Teste exploratório** para identificar comportamentos inesperados (ex.: mensagens de erro fora do padrão).  

2. **Níveis de teste:**  
   - **Teste de Unidade:** Não aplicável (frontend puro).  
   - **Teste de Integração:** Verificar a comunicação entre o front‑end e o endpoint de autenticação.  
   - **Teste de Sistema:** Execução completa do fluxo de login nos navegadores suportados.  

3. **Ferramentas:**  
   - **Selenium WebDriver** (JavaScript/TypeScript) – automação de UI.  
   - **Postman** – validação rápida do endpoint de login (GET/POST).  
   - **Jira Xray** – gerenciamento de casos de teste e rastreabilidade.  
   - **BrowserStack** – execução cross‑browser em ambientes virtuais.  

4. **Critérios de aceitação:**  
   - Todos os **cenários críticos** (1‑3) executados com **pelo menos 95 % de cobertura** de combinações de dados válidos/invalidos.  
   - **Nenhum defeito crítico** (Severity = 1) aberto ao final da fase de teste.  

---  

## 4. Tipos de Teste  

| Tipo de Teste | Descrição | Ferramenta(s) |
|---------------|-----------|---------------|
| **Funcional** | Verifica se o login aceita credenciais corretas, rejeita senha incorreta e exibe mensagens de campo obrigatório. | Selenium, Cypress |
| **Usabilidade** | Avalia a clareza das mensagens, ordem de tabulação e foco automático nos campos. | Manual + Checklist |
| **Compatibilidade** | Garante comportamento idêntico nos navegadores suportados. | BrowserStack, Selenium Grid |
| **Segurança (Básica)** | Confirma que a senha não é exibida em texto e que a comunicação usa HTTPS. | OWASP ZAP (scan rápido) |
| **Regressão** | Reexecuta os cenários críticos após correções ou atualizações de UI. | Selenium (pipeline CI) |

---  

## 5. Ambiente de Teste  

| **Componente** | **Versão / Configuração** |
|----------------|---------------------------|
| Sistema Operacional | Windows 10 / macOS 13 (últimas atualizações) |
| Navegadores | Chrome 124, Firefox 124, Edge 124 |
| URL de teste | `https://the-internet.herokuapp.com/login` |
| Servidor de teste | Ambiente de produção (público) – sem necessidade de sandbox |
| Banco de Dados | Não aplicável (autenticação simulada) |
| Ferramentas CI/CD | GitHub Actions – pipeline de automação de testes |
| Rede | Conexão de internet corporativa com firewall padrão |

---  

## 6. Critérios de Entrada  

| **Item** | **Condição** |
|----------|--------------|
| Requisitos | Documentos de requisitos de login aprovados e assinados. |
| Ambiente | URL acessível, navegadores instalados e configurados. |
| Dados de teste | Conjunto de credenciais válidas (`tomsmith / SuperSecretPassword!`) e inválidas preparados. |
| Ferramentas | Scripts de automação compilados e sem erros críticos. |
| Aprovação | Plano de teste revisado e aprovado pelo PO e pelo Gerente de QA. |

---  

## 7. Critérios de Saída  

| **Condição** | **Descrição** |
|--------------|----------------|
| Execução concluída | Todos os casos de teste planejados executados e registrados. |
| Defeitos críticos | Zero defeitos críticos (Severity = 1) pendentes. |
| Cobertura | Cobertura mínima de 95 % dos cenários de teste. |
| Relatório | Relatório de teste entregue ao PO e ao time de desenvolvimento. |
| Aprovação | Sign‑off do QA Lead e do Product Owner. |

---  

## 8. Riscos  

| **Risco** | **Probabilidade** | **Impacto** | **Mitigação** |
|-----------|-------------------|-------------|---------------|
| Instabilidade da URL pública (downtime) | Média | Alta | Agendar execução em janela de manutenção; usar monitoramento de disponibilidade. |
| Alteração inesperada da UI (IDs, classes) | Alta | Média | Manter localizadores robustos (XPath baseado em atributos `data-test` ou `placeholder`). |
| Bloqueio de IPs por firewall corporativo | Baixa | Média | Configurar whitelist temporária para o IP da máquina de teste. |
| Dados de login válidos expirarem | Baixa | Alta | Criar conta de teste permanente ou usar API para reset de senha. |
| Falha de integração CI (pipeline) | Média | Média | Scripts de fallback e execução manual em caso de falha. |

---  

## 9. Cronograma  

| **Atividade** | **Responsável** | **Início** | **Término** | **Duração** |
|---------------|----------------|------------|-------------|------------|
| Revisão de requisitos e preparação de dados | Analista de QA | 08/04/2026 | 09/04/2026 | 2 dias |
| Criação/Atualização de scripts de automação | Engenheiro de Teste | 10/04/2026 | 13/04/2026 | 4 dias |
| Configuração de ambientes (BrowserStack, CI) | DevOps | 10/04/2026 | 12/04/2026 | 3 dias |
| Execução de testes funcionais (Cenário 1‑3) | Engenheiro de Teste | 14/04/2026 | 16/04/2026 | 3 dias |
| Testes de compatibilidade (Chrome/Firefox/Edge) | Engenheiro de Teste | 17/04/2026 | 18/04/2026 | 2 dias |
| Testes de usabilidade e segurança básica | Analista de QA | 19/04/2026 | 20/04/2026 | 2 dias |
| Análise de resultados e reporte de defeitos | QA Lead | 21/04/2026 | 22/04/2026 | 2 dias |
| Reteste / regressão (casos com defeitos) | Engenheiro de Teste | 23/04/2026 | 24/04/2026 | 2 dias |
| Elaboração do Relatório Final de Teste | QA Lead | 25/04/2026 | 26/04/2026 | 2 dias |
| Revisão e aprovação do relatório | PO / Gerente de QA | 27/04/2026 | 28/04/2026 | 2 dias |

**Total estimado:** 20 dias úteis.

---  

*Este Plano de Teste foi elaborado de acordo com as melhores práticas de QA e está sujeito a revisões conforme novas informações ou mudanças de escopo.*