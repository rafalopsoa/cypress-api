/// <reference types="cypress" />

const { reservationData } = require("../fixtures/reservationData.json");
let token;

describe("Testes de criação de reserva na API Restful Booker via POST", () => {

    //qual a diferença entre before e beforeEach?
    before(() => {
        cy.login("admin", "password123").then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.token;
            cy.log("Token gerado: " + token);
        });
    });

    it("Deve criar uma reserva com sucesso na API", () => {
        cy.CreateBooking(reservationData).then((response) => {
            expect(response.status).to.eq(200);
            cy.log("Status: " + response.status); // aparece no painel do Cypress
            cy.log("Resposta completa:", response); // aparece no Console do DevTools
            cy.log("ID da reserva criada:", response.body.bookingid); // o ID da reserva criada
        });
    });

    it("Deve criar uma reserva com dados inválidos na API", () => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            failOnStatusCode: false,
            body: {
                firstname: "Rafaela",
                lastname: "Brown",
                totalprice: "abc",
                depositpaid: true,
                bookingdates: {
                    checkin: "2018-01-01",
                    checkout: "2019-01-01",
                },
                additionalneeds: "Breakfast",
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("bookingid");
        });
    });

    it("Deve criar uma reserva com campos em branco na API",() => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            failOnStatusCode: false,
            body: {
            }
        }).then((response) => {
            expect(response.status).to.eq(500);
            cy.log("Status: " + response.status); // aparece no painel do Cypress
            console.log("Resposta completa:", response); // aparece no Console do DevTools
        });
    });

    it("Deve criar uma reserva com campos nulos na API", () =>{
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            failOnStatusCode: false,
            body: {
                firstname: null,
                lastname: null,
                totalprice: null,
                depositpaid: null,
                bookingdates: {
                    checkin: null,
                    checkout: null
                },
                additionalneeds: null
            }
        }).then((response) => {
            expect(response.status).to.eq(500); //Não deveria ser 500, mas sim 400. Isso é um bug da API Restful Booker.
            cy.log("Status: " + response.status);
            console.log("Resposta completa:", response);
        });
    });

    it("Deve criar uma reserva passando campos que não existem na API", () => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            failOnStatusCode: false,
            body: {
                firstname: "Rafaela",
                lastname: "Brown",
                totalprice: 111,  
                depositpaid: true,
                bookingdates: {
                    checkin: "2018-01-01",
                    checkout: "2019-01-01",
                },
                additionalneeds: "Breakfast",
                campoInexistente1: "valor1",    
                campoInexistente2: "valor2"
            }
        }).then((response) => {
            expect(response.status).to.eq(200); //Não deveria ser 200, mas sim 400. Isso é um bug da API Restful Booker. Como a API aceita campos que não existem?
            cy.log("Status: " + response.status); // aparece no painel do Cypress
            console.log("Resposta completa:", response); // aparece no Console do DevTools
            cy.log(response.body); // aparece no Console do DevTools
        });
    });
});