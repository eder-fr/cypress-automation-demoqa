import practiceForm from '../pages/practiceFormPage'

describe('Item 1 - Practice Form', () => {

  it('Deve preencher o formulário Practice Form com sucesso e exibir o modal de confirmação', () => {

    // Massa de dados dinâmica para evitar conflitos entre execuções
    const nome = 'João_' + Date.now()
    const sobrenome = 'Alves'
    const email = `teste_${Date.now()}@qa.com`

    // Acessa o site e navega até o formulário
    practiceForm.acessarSite()
    practiceForm.acessarFormulario()
    practiceForm.validarPagina()

    // Preenche dados obrigatórios do formulário
    practiceForm.preencherNome(nome)
    practiceForm.preencherSobrenome(sobrenome)
    practiceForm.preencherEmail(email)
    
    // Preenche os demais campos do formulário
    practiceForm.preencherFormulario()

    // Submete o formulário
    practiceForm.submeterFormulario()

    // Valida se o modal foi exibido com os dados corretos
    practiceForm.validarModal(nome, sobrenome)

  })

})