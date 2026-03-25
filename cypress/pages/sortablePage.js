class SortablePage {

  acessarSite() {
    cy.visit('https://demoqa.com/')
  }

  acessarMenu() {
    cy.contains('Interactions').click()
    cy.contains('Sortable').click()
  }

  validarPagina() {
    cy.url().should('include', 'sortable')
    cy.contains('Sortable').should('be.visible')
  }

   simularDragAndDrop() {

    cy.get('.vertical-list-container .list-group-item')
      .then((itens) => {

      // Simula movimentação de itens
      cy.wrap(itens[0])
        .trigger('mousedown', { which: 1 })

      cy.wrap(itens[5])
        .trigger('mousemove')
        .trigger('mouseup', { force: true })
    })
  }

  validarOrdemCrescente() {

  const ordemEsperada = ['One', 'Two', 'Three', 'Four', 'Five', 'Six']

    cy.get('.vertical-list-container .list-group-item')
      .each((el, index) => {
      cy.wrap(el).should('contain', ordemEsperada[index])
    })
}

}

export default new SortablePage()