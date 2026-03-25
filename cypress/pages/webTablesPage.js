class WebTablesPage {

  acessarSite() {
    cy.visit('https://demoqa.com/')
  }

  acessarMenu() {
    cy.contains('Elements').click()
    cy.contains('Web Tables').click()
  }

  validarPagina() {
    cy.url().should('include', 'webtables')
    cy.contains('Web Tables').should('be.visible')
  }

  clicarEmAdicionar() {
    cy.get('#addNewRecordButton').click()
  }

  preencherFormulario(usuario) {
    cy.get('#firstName')
      .clear()
      .type(usuario.nome)

    cy.get('#lastName')
      .clear()
      .type(usuario.sobrenome)

    cy.get('#userEmail')
      .clear()
      .type(usuario.email)

    cy.get('#age')
      .clear()
      .type(usuario.idade)

    cy.get('#salary')
      .clear()
      .type(usuario.salario)

    cy.get('#department')
      .clear()
      .type(usuario.departamento)
  }

  submeterRegistro() {
    cy.get('#submit').click()

    // valida que o modal fechou
    cy.get('#registration-form-modal').should('not.exist')
}

  validarRegistroCriado(nome) {
    cy.contains(nome, { timeout: 10000 }).should('be.visible')
  }

  editarPrimeiroRegistro() {
    cy.get('[id^="edit-record"]').first().click()
  }

  editarNome(novoNome) {
    cy.get('#firstName')
      .should('be.visible')
      .type('{selectall}{backspace}')
      .type(novoNome)
  }

  validarRegistroEditado(novoNome) {
    cy.contains(novoNome).should('be.visible')
  }

  deletarPrimeiroRegistro() {
    cy.get('[id^="delete-record"]').first().click({ force: true })
  }

}

export default new WebTablesPage()