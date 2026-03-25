import webTables from '../pages/webTablesPage'

describe('Item 3 - Web Tables', () => {

  it('Deve criar, editar e deletar um registro na tabela com sucesso', () => {

    // Massa de dados dinâmica para evitar conflitos
    const novoNome = 'Editado_' + Date.now()

    const usuario = {
      nome: 'User_' + Date.now(),
      sobrenome: 'Teste',
      email: `user_${Date.now()}@qa.com`,
      idade: '30',
      salario: '5000',
      departamento: 'QA'
    }

    // Acessa página inicial e navega até Web Tables
    webTables.acessarSite()
    webTables.acessarMenu()
    webTables.validarPagina()

    // CREATE - Criar registro
    webTables.clicarEmAdicionar()
    webTables.preencherFormulario(usuario)
    webTables.submeterRegistro()

    // Valida que o registro foi criado com sucesso
    webTables.validarRegistroCriado(usuario.nome)

    // UPDATE - Editar registro
    webTables.editarPrimeiroRegistro()
    webTables.editarNome(novoNome)
    webTables.submeterRegistro()

    // Valida que o nome foi atualizado
    webTables.validarRegistroEditado(novoNome)

    // DELETE - Remover registro
    webTables.deletarPrimeiroRegistro()

    // Valida que o registro não está mais visível na tabela
    cy.contains(novoNome).should('not.exist')

  })

})