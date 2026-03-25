import progressBar from '../pages/widgetProgressBar'

describe('Item 4 - Progress Bar', () => {

  it('Deve controlar o Progress Bar e validar valores', () => {

    // Acessa página
    progressBar.acessarSite()
    progressBar.acessarMenu()
    progressBar.validarPagina()

    // Inicia progresso
    progressBar.clicarEmStart()

    // Para próximo de 25%
    progressBar.pararEm25()

    // Valida valor
    progressBar.validarValorAte25()

    // Finaliza progresso
    progressBar.concluirProgresso()

    // Reseta
    progressBar.resetar()

  })

})

// Nota: O componente Progress Bar não apresentou o comportamento esperado, com falhas intermitentes.
//       Apliquei estratégias para reduzir instabilidade, porém o reset pode não refletiu o estado esperado.
//       Em um cenário real, trataria esse comportamento com apoio do time de desenvolvimento.