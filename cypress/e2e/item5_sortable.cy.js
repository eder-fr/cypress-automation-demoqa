import sortable from '../pages/sortablePage'

describe('Item 5 - Sortable', () => {

  it('Deve ordenar elementos em ordem crescente utilizando drag and drop', () => {

    sortable.acessarSite()
    sortable.acessarMenu()
    sortable.validarPagina()

    // Simula
    sortable.simularDragAndDrop()

    // Valida
    sortable.validarOrdemCrescente()

  })

})

// Nota: Durante os testes me deparei com limitações do Cypress com drag and drop em componentes.
//       Este teste está validando estrutura e tentativa de interação.