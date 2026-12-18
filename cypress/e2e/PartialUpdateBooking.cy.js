/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

describe('Testes de atualização parcial de reservas na API Restful Booker via PATCH', () => {

    let token;
    const reservationData = require('../fixtures/reservationData.json');
    let bookingId;
    let patchData;

before(() => {
    cy.login("admin", "password123").then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.token;
        });
    });

    beforeEach(() => {
        patchData = {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
            totalprice: faker.number.int({ min: 100, max: 1000 }),
            depositpaid: true,
            bookingdates: {
                checkin: "2026-01-01",
                checkout: "2026-01-10",
            },
            additionalneeds: faker.lorem.word(),
        };  

        // cria uma reserva fresca antes de CADA teste
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/booking",
            body: patchData,
            }).then((response) => {
            expect(response.status).to.eq(200);
            bookingId = response.body.bookingid; 
            });
        });

        it('Deve tentar atualizar uma reserva parcial sem autenticação', () => {
            const newDate = {
                bookingdates: {
                    checkin: "2027-05-01",
                    checkout: "2027-12-31"
                }
            }
            cy.request({
                method: "PATCH",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                failOnStatusCode: false,
                body: newDate,
            }).then((response) => {
                expect(response.status).to.eq(403); // Atualização sem autenticação: API retorna 403.
                cy.log("Resposta completa:", response);
                console.log("Resposta completa:", response);
            });
        });

        it('Deve atualizar as datas de check-in e check-out', () => {
            const newDate = {
                bookingdates: {
                    checkin: "2027-05-01",
                    checkout: "2027-12-31"
                }
            }
            cy.request({
                method: "PATCH",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
                headers: {
                    Cookie: `token=${token}`,
                },
                body: newDate,
            }).then((response) => {
                expect(response.status).to.eq(200);

                cy.request({
                method: "GET",
                url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            }).then((getResponse) => {
                expect(getResponse.status).to.eq(200);  
                // (a) o que o PATCH mudou:
                expect(getResponse.body.bookingdates.checkin).to.eq("2027-05-01");
                expect(getResponse.body.bookingdates.checkout).to.eq("2027-12-31");
                // (b) PROVA de que é parcial: o resto continuou igual à criação:
                expect(getResponse.body.firstname).to.eq(patchData.firstname);
                expect(getResponse.body.lastname).to.eq(patchData.lastname);
                });
            });
        });
    })
