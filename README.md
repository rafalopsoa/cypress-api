# Testes de API com Cypress: Restful Booker

Testes automatizados da [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html), uma API pública de reservas de hotel criada para a prática de testes. O projeto cobre autenticação e as operações de criar, consultar, atualizar e excluir reservas, com cenários positivos e negativos.

## Tecnologias

- [Cypress](https://www.cypress.io/) 16: execução dos testes e requisições com `cy.request`
- [Faker](https://fakerjs.dev/) 10: geração de dados dinâmicos
- JavaScript

## Como executar

Você precisa do [Node.js](https://nodejs.org/) 22 (a partir da 22.13), 24 ou 26+ e de acesso à internet, pois os testes chamam a API real.

```bash
git clone https://github.com/rafalopsoa/cypress-api.git
cd cypress-api
npm install
```

| Comando | O que faz |
| --- | --- |
| `npm run cy:run` | Executa todos os testes no terminal |
| `npm run cy:open` | Abre a interface do Cypress |

Para executar um único arquivo:

```bash
npx cypress run --spec cypress/e2e/auth.cy.js
```

## Cenários

São 23 testes, divididos por operação:

| Arquivo | Operação | Testes | Cenários |
| --- | --- | --- | --- |
| `auth.cy.js` | `POST /auth` | 5 | Login com sucesso e geração de token; senha errada; usuário errado; ambos errados; campos vazios |
| `CreateBooking.cy.js` | `POST /booking` | 5 | Dados válidos; preço inválido; corpo vazio; campos nulos; campos inexistentes |
| `GetBookingIds.cy.js` | `GET /booking` e `GET /booking/:id` | 4 | Lista de reservas; reserva específica; ID inexistente; ID com letras |
| `UpdateBooking.cy.js` | `PUT /booking/:id` | 5 | Sem autenticação; atualização completa; reserva inexistente; dados inválidos; corpo vazio |
| `PartialUpdateBooking.cy.js` | `PATCH /booking/:id` | 2 | Sem autenticação; alteração das datas sem afetar o nome |
| `DeleteBooking.cy.js` | `DELETE /booking/:id` | 2 | Sem autenticação; exclusão de reserva existente |

Os testes de atualização e exclusão criam uma reserva nova antes de cada cenário, para não dependerem uns dos outros.

## Comportamentos encontrados na API

Os testes registram o comportamento atual da API, inclusive quando ele difere do que se espera de uma API REST:

| Situação | Retorno atual | Esperado |
| --- | --- | --- |
| Login com credenciais inválidas | `200` com `"reason": "Bad credentials"` | `401` |
| Criar reserva com corpo vazio ou campos nulos | `500` | `400` |
| Criar reserva com texto no campo de preço | `200` | `400` |
| Criar reserva com campos inexistentes | `200` | `400` |
| Atualizar reserva com texto no campo de preço | `200` | `400` |
| Atualizar reserva inexistente | `405` | `404` |

## Estrutura

```text
cypress/
├── e2e/           # testes, um arquivo por operação
├── fixtures/      # dados fixos de reserva
└── support/       # comandos reutilizáveis: cy.login e cy.CreateBooking
cypress.config.js  # configuração do Cypress
```

## Observações

- A API é pública e compartilhada. Uma falha pode vir de instabilidade do serviço ou de dados alterados por outras pessoas.
- As credenciais nos testes (`admin` / `password123`) são as de demonstração, divulgadas na documentação da API.

## Autoria

[Rafaela Lopes](https://github.com/rafalopsoa)
