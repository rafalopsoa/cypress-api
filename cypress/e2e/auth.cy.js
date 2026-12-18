/// <reference types="cypress" />

describe ('Testes de autenticação na API Restful Booker', () => {
    it('Deve realizar o login com sucesso na API', () => {
        cy.login().then((response) => {
            expect(response.status).to.eq(200);
            cy.log("Status: " + response.status);   // aparece no painel do Cypress
            cy.log("Resposta completa:", response);  // aparece no Console do DevTools
            cy.log("Token:", response.body.token);   // o token gerado
        });
    });

    it('Deve realizar o login com senha errada', () => {
            cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                username: "admin",
                password: "wrongpassword",
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("reason", "Bad credentials");
        });
    });

    it('Deve realizar o login com usuário incorreto', () => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                username: "wronguser",
                password: "password123",
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("reason", "Bad credentials");
        });
    });

    it('Deve realizar o login com usuário e senha incorretos', () => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                username: "usuarioerrado",
                password: "senhaerrada",
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("reason", "Bad credentials");
        });
    });

    it('Deve realizar o login com usuário e senha vazios', () => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                username: "",
                password: "",
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("reason", "Bad credentials");
            expect(response.body).to.have.property("reason").not.to.be.empty;
        });
    });
});