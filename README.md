# QA Automation Challenge - DemoQA

Este repositório contém a automação de testes end-to-end desenvolvida com Cypress como parte de um desafio técnico para a área de Qualidade de Software (QA).

---

## Tecnologias utilizadas

- JavaScript
- Cypress
- Node.js

---

## Estrutura do projeto

- `cypress/e2e` -> arquivos de teste  
- `cypress/pages` -> Page Objects (organização e reutilização)  
- `cypress/fixtures` -> dados de apoio  

---

## Cenários automatizados

- Preenchimento de formulário (Practice Form)  
- Validação de nova janela (Browser Windows)  
- CRUD em tabela (Web Tables)  
- Controle de Progress Bar  
- Ordenação com Drag and Drop (Sortable)  

---

## Instalar dependências:
```bash
npm install
```
---

## Como executar o projeto:
```bash
npx cypress open
```
---

## Decisões técnicas

- Utilização do padrão Page Object para melhor organização e reutilização de código.
- Uso de dados dinâmicos para evitar conflitos em execuções repetidas.
- Aplicação de validações focadas na interface do usuário.
- Adaptação de testes em cenários com limitações da ferramenta (ex: drag and drop e progress bar).

---

## Objetivo

Demonstrar conhecimentos em automação de testes, organização de código e boas práticas de QA, simulando cenários reais de validação de aplicações web.

---

## Autor

Projeto desenvolvido por Éder Rocha.