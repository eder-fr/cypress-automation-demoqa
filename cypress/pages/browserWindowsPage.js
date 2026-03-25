class BrowserWindowsPage {

  acessarSite() {
    cy.visit('https://demoqa.com/')
  }

  acessarMenu() {
    cy.contains('Alerts, Frame & Windows').click()
    cy.contains('Browser Windows').click()
  }

  validarPagina() {
    cy.url().should('include', 'browser-windows')
    cy.contains('Browser Windows').should('be.visible')
  }

  abrirNovaJanela() {
  // Intercepta a chamada do window.open
  cy.window().then((win) => {
  cy.stub(win, 'open').as('windowOpen')
  })

  // Aciona o botão que abriria uma nova janela
  cy.get('#windowButton').click()

  // Valida que a tentativa de abertura da nova janela foi executada
  cy.get('@windowOpen').should('be.called')
  }

  validarConteudoNovaJanela() {
  // Navega manualmente para a URL da nova janela
  cy.visit('https://demoqa.com/sample')

  // Valida que o conteúdo esperado da página está visível
  cy.contains('This is a sample page')
    .should('be.visible')
    .and('have.text', 'This is a sample page')
  }

}

export default new BrowserWindowsPage()