class PracticeFormPage {

  acessarSite() {
    cy.visit('https://demoqa.com/')
  }

  acessarFormulario() {
    cy.contains('Forms').click()
    cy.contains('Practice Form').click()
  }

  validarPagina() {
    cy.url().should('include', 'automation-practice-form')
    cy.contains('Student Registration Form').should('be.visible')
  }

  preencherNome(nome) {
  cy.get('#firstName').type(nome)
  }

  preencherSobrenome(sobrenome) {
  cy.get('#lastName').type(sobrenome)
  }

  preencherEmail(email) {
  cy.get('#userEmail').type(email)
  }

  preencherFormulario() {

  cy.get('label[for="gender-radio-1"]').click()

  cy.get('#userNumber').type('1111115555')

  cy.get('#dateOfBirthInput')
    .type('{selectall}15 Mar 2000{enter}')

  cy.get('#subjectsInput').type('Maths{enter}')

  cy.get('label[for="hobbies-checkbox-3"]').click()

  cy.get('#uploadPicture').selectFile('cypress/fixtures/Desafio_QA.txt')

  cy.get('#currentAddress').type('Rua Azul, 30')

  cy.get('#state').click()
  cy.contains('NCR').click()

  cy.get('#city').click()
  cy.contains('Delhi').click()
  }

  submeterFormulario() {
  cy.get('#submit').click()
  }

  validarModal(nome, sobrenome) {
  cy.contains('Thanks for submitting the form').should('be.visible')
  cy.contains(`${nome} ${sobrenome}`).should('be.visible')
  }
}

export default new PracticeFormPage()