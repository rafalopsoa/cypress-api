/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

describe('Testes de atualização de reservas na API Restful Booker via PUT', () => {
    let token;
    const reservationData = require('../fixtures/reservationData.json');
    let bookingId;
    let updateData = {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
            totalprice: faker.number.int({ min: 100, max: 1000 }),
            depositpaid: true,
            bookingdates: {
                checkin: faker.date.future().toISOString().split('T')[0],
                checkout: faker.date.future().toISOString().split('T')[0],
            },
            additionalneeds: faker.lorem.word(),
        };
 
    before(() => {
    cy.login("admin", "password123").then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.token;
        });
    });

    beforeEach(() => {
        // cria uma reserva fresca antes de CADA teste
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            body : {
                "firstname": updateData.firstname,
                "lastname": updateData.lastname,
                "totalprice": faker.number.int({ min: 100, max: 1000 }),
                "depositpaid": true,
                "bookingdates": {
                    "checkin": faker.date.future().toISOString().split('T')[0],
                    "checkout": faker.date.future().toISOString().split('T')[0]
                },
                "additionalneeds": faker.lorem.word()   
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
            bookingId = response.body.bookingid; 
        });
    });

    it('Deve tentar atualizar uma reserva sem autenticação', () => {
  
        cy.request({
            method: "PUT",
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            failOnStatusCode: false,
            body: reservationData,
        }).then((response) => {
            expect(response.status).to.eq(403); // Atualização sem autenticação: API retorna 403.
            cy.log("Resposta completa:", response);
            console.log("Resposta completa:", response);
            });
        });
    

    it('Deve atualizar uma reserva existente com sucesso', () => {
        cy.request({
                method: "PUT",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                headers: {
                    Cookie: `token=${token}`,
                },
                body: updateData,
            }).then((response) => {
                expect(response.status).to.eq(200);

            cy.request({
                method: "GET",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            }).then((getResponse) => {
                expect(getResponse.status).to.eq(200);  
                expect(getResponse.body.firstname).to.equal(updateData.firstname);
                expect(getResponse.body.lastname).to.equal(updateData.lastname);
                expect(getResponse.body.totalprice).to.equal(updateData.totalprice);
                expect(getResponse.body.depositpaid).to.equal(updateData.depositpaid);
                expect(getResponse.body.bookingdates.checkin).to.equal(updateData.bookingdates.checkin);
                expect(getResponse.body.bookingdates.checkout).to.equal(updateData.bookingdates.checkout);
                expect(getResponse.body.additionalneeds).to.equal(updateData.additionalneeds);
            })

            });
        });
    

    it('Deve tentar atualizar uma reserva inexistente', () => {
        cy.request({
            method: "PUT",
            url: "https://restful-booker.herokuapp.com/booking/999999999",
            headers: {
                Cookie: `token=${token}`,
            },
            body: {
                firstname: "Rafaela",
                lastname: "Santos",
                totalprice: 222,
                depositpaid: false,
                bookingdates: {
                    checkin: "2026-02-01",
                    checkout: "2026-02-10",
                },
                additionalneeds: "Dinner",
            },
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(405); // Reserva inexistente: API retorna 405.
            cy.log("Resposta completa:", response); // Padrão REST esperaria 404 (Not Found). Defeito/peculiaridade da API Restful Booker.
            console.log("Resposta completa:", response);
        });
    })

    it('Deve tentar atualizar uma reserva com dados inválidos', () => {
            cy.request({
                method: "PUT",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                headers: {
                    Cookie: `token=${token}`,
                },
                failOnStatusCode: false,
                body: {
                    firstname: "Rafaela",
                    lastname: "Silva",
                    totalprice: "abcde",
                    depositpaid: 1,
                    bookingdates: {
                        checkin: "2026-02-01",
                        checkout: "2026-02-10",
                    },
                    additionalneeds: "Brunch americano",
                },
            }).then((response) => {
                expect(response.status).to.eq(200); // API aceita dados inválidos e retorna 200. O esperado seria 400 (Bad Request).
                cy.log("Resposta completa:", response);
                console.log("Resposta completa:", response);
            });
        })
  

    it('Deve tentar atualizar uma reserva com campos em branco', () => {
        cy.request({
            method: "PUT",
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            headers: {
                Cookie: `token=${token}`,
            },
            failOnStatusCode: false,
            body: {

            },
        }).then((response) => {
            expect(response.status).to.eq(400); // Campos obrigatórios ausentes: API retorna 400.
        });
    });
})   
