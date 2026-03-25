class widgetProgressBar {

  acessarSite() {
    cy.visit('https://demoqa.com/')
  }

  acessarMenu() {
    cy.contains('Widgets').click()
    cy.contains('Progress Bar').click()
  }

  validarPagina() {
    cy.url().should('include', 'progress-bar')
    cy.contains('Progress Bar').should('be.visible')
  }

  clicarEmStart() {
    cy.get('#startStopButton')
      .should('have.text', 'Start')
      .click()
  }

  pararEm25() {
    cy.get('.progress-bar')
      .should(($el) => {
      const valor = Number($el.attr('aria-valuenow'))

      // Espera até chegar próximo de 25
      expect(valor).to.be.within(20, 24)
    })

    cy.get('#startStopButton').click()
  }

  validarValorAte25() {
    cy.get('.progress-bar')
      .invoke('attr', 'aria-valuenow')
      .then((valor) => {
        expect(Number(valor)).to.be.lte(25)
      })
  }

  concluirProgresso() {

    cy.get('#startStopButton').then(($btn) => {

      if ($btn.text() === 'Start') {
        cy.wrap($btn).click()
      }

    })

    // Espera chegar em 100%
    cy.get('.progress-bar', { timeout: 20000 })
      .should('have.text', '100%')
  }

  resetar() {

    cy.get('#resetButton')
      .should('be.visible')
      .click({ force: true })
    cy.get('.progress-bar').should('be.visible')
  }
}

export default new widgetProgressBar()