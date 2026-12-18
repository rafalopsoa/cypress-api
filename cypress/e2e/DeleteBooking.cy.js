/// <reference types="cypress" />

describe('Testes de exclusão de reservas na API Restful Booker via DELETE', () => {
    let token;
    let bookingId;
    const reservationData = require('../fixtures/reservationData.json');

    before(() => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                username: "admin",
                password: "password123",
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.token;
        });
    });

    beforeEach(() => {
    // cria uma reserva fresca antes de CADA teste
    cy.request({
        method: "POST",
        url: "https://restful-booker.herokuapp.com/booking",
        body: reservationData,
    }).then((response) => {
        expect(response.status).to.eq(200);
        bookingId = response.body.bookingid;
    });
    });

    it('Deve tentar excluir uma reserva sem autenticação', () => {

            cy.request({
                method: "DELETE",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                failOnStatusCode: false,
            }).then((response) => {
                expect(response.status).to.eq(403); // Exclusão sem autenticação: API retorna 403.
                cy.log("Resposta completa:", response);
                console.log("Resposta completa:", response);
            });
        });

    it ('Deve excluir uma reserva existente com sucesso', () => {
            cy.request({
                method: "DELETE",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                headers: {
                    Cookie: `token=${token}`,
                },
            }).then((response) => {
                expect(response.status).to.eq(201);
                cy.log("Resposta completa:", response);
                console.log("Resposta completa:", response);
                console.log("ID da reserva excluída:", bookingId);
                expect(response.body).to.eq("Created");
            });
        });
    });
