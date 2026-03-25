describe('Fluxo API - BookStore', () => {

  it('Deve criar usuário, autenticar, adicionar livros e validar vínculo', () => {

    let userId
    const username = 'user_' + Date.now()
    const password = 'Qa@123456'
    let token
    let isbn1
    let isbn2

    // Criar usuário
    cy.request({
      method: 'POST',
      url: 'https://demoqa.com/Account/v1/User',
      body: {
        userName: username,
        password: password
      }
    }).then((createUserResponse) => {

      console.log(createUserResponse.body)
      cy.log('Username: ' + username)

      userId = createUserResponse.body.userID

      expect(createUserResponse.status).to.eq(201)
      expect(createUserResponse.body.userID).to.exist
      expect(createUserResponse.body.userID).to.not.be.empty

      // Gerar token
      cy.request({
        method: 'POST',
        url: 'https://demoqa.com/Account/v1/GenerateToken',
        body: {
          userName: username,
          password: password
        }
      }).then((tokenResponse) => {

        token = tokenResponse.body.token
        cy.log('Token gerado')

        expect(tokenResponse.status).to.eq(200)
        expect(token).to.exist
        expect(token).to.not.be.empty

        // Validar autorização
        cy.request({
          method: 'POST',
          url: 'https://demoqa.com/Account/v1/Authorized',
          body: {
            userName: username,
            password: password
          }
        }).then((authResponse) => {

          expect(authResponse.status).to.eq(200)
          expect(authResponse.body).to.eq(true)
        })

        // Listar livros disponíveis
        cy.request({
          method: 'GET',
          url: 'https://demoqa.com/BookStore/v1/Books'
        }).then((booksResponse) => {

          expect(booksResponse.status).to.eq(200)
          expect(booksResponse.body.books).to.exist
          expect(booksResponse.body.books).to.not.be.empty
          expect(booksResponse.body.books.length).to.be.at.least(2)

          // Capturar ISBNs
          isbn1 = booksResponse.body.books[0].isbn
          isbn2 = booksResponse.body.books[1].isbn

          // Adicionar livros ao usuário
          cy.request({
            method: 'POST',
            url: 'https://demoqa.com/BookStore/v1/Books',
            headers: {
              Authorization: 'Bearer ' + token
            },
            body: {
              userId: userId,
              collectionOfIsbns: [
                { isbn: isbn1 },
                { isbn: isbn2 }
              ]
            }
          }).then((bookStoreResponse) => {

            expect(bookStoreResponse.status).to.eq(201)
            expect(bookStoreResponse.body.books).to.exist
            expect(bookStoreResponse.body.books).to.not.be.empty

            // Validar livros vinculados ao usuário
            cy.request({
              method: 'GET',
              url: `https://demoqa.com/Account/v1/User/${userId}`,
              headers: {
                Authorization: 'Bearer ' + token
              }
            }).then((linkedBooksResponse) => {

              expect(linkedBooksResponse.status).to.eq(200)
              expect(linkedBooksResponse.body.books).to.exist
              expect(linkedBooksResponse.body.books).to.not.be.empty

              const isbns = linkedBooksResponse.body.books.map(book => book.isbn)

              // Validação de quantidade
              expect(isbns.length).to.be.at.least(2)

              // Validação de conteúdo
              expect(isbns).to.include(isbn1)
              expect(isbns).to.include(isbn2)

            })
          })
        })
      })
    })
  })
})