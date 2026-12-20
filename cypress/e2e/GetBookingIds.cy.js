/// <reference types="cypress" />   

describe('Testes de pesquisa de IDs de reserva na API Restful Booker via GET', () => {
 
    it('Deve retornar todos os IDs de reserva', () => {
        cy.request({
            method: "GET",
            url:"https://restful-booker.herokuapp.com/booking",
        }).then((response) => {
            expect(response.status).to.eq(200);
            
        })
    });

    it('Deve retornar um ID de reserva específico', () => { 
        cy.request({
            method: "GET",
            url:"https://restful-booker.herokuapp.com/booking",
        }).then((response) => {
            expect(response.status).to.eq(200);
            const bookingId = response.body[0].bookingid;

            cy.request({
            method: "GET",
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property("firstname");
            });
        })
    });

    it('Deve retornar um ID de reserva que não existe', () => {
        cy.request({
            method: "GET",
            url:"https://restful-booker.herokuapp.com/booking/999999999",
            failOnStatusCode: false, // para não falhar o teste caso o status code seja diferente de 2xx
        }).then((response) => {
            expect(response.status).to.eq(404);
            expect(response.body).to.not.have.property("bookingid");
        })
    });

    it('Deve retornar um ID de reserva com caracteres inválidos', () => {
        cy.request({
            method: "GET",
            url:"https://restful-booker.herokuapp.com/booking/abc",
            failOnStatusCode: false, // para não falhar o teste caso o status code seja diferente de 2xx
        }).then((response) => {
            expect(response.status).to.eq(404);
        })
    });
});
