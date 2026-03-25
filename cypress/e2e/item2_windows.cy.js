import browserWindows from '../pages/browserWindowsPage'

describe('Item 2 - Browser Windows', () => {

  it('Deve abrir nova janela e validar conteúdo exibido', () => {

    browserWindows.acessarSite()
    browserWindows.acessarMenu()
    browserWindows.validarPagina()

    // Abre a nova "janela" na mesma aba
    browserWindows.abrirNovaJanela()

    // Valida o conteúdo da nova janela aberta
    browserWindows.validarConteudoNovaJanela()

  })

})