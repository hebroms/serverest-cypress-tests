import { generateUsuarioAdmin } from '../../factories/usuarioFactory';
import { generateProduto } from '../../factories/produtoFactory';
import { Routes } from '../../support/routes';
import { Messages } from '../../support/messages';

const TIPO_TESTE = 'API_LOJA';
const TEST_SUITE = 'API - Produtos e Carrinhos';

describe(`${TEST_SUITE}`, () => {
  let token;
  let produtoId;

  beforeEach(() => {
    const admin = generateUsuarioAdmin();
    cy.setTestUser(admin.email, admin.password);

    cy.criarUsuarioViaApi(admin).then(() => {
      cy.loginViaApi({ email: admin.email, password: admin.password }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.authorization).to.include('Bearer');
        token = response.body.authorization;
      });
    });
  });

  it('[TC030] deve cadastrar um produto com sucesso', () => {
    const produto = generateProduto();

    cy.request({
      method: 'POST',
      url: `${Routes.apiUrl()}${Routes.api.produtos}`,
      headers: {
        Authorization: token
      },
      body: produto
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('message', Messages.Api.produtos.cadastroSucesso);
      expect(response.body).to.have.property('_id');
    });
  });

  it('[TC031] deve listar produtos e validar contrato básico da resposta', () => {
    cy.request('GET', `${Routes.apiUrl()}${Routes.api.produtos}`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('quantidade');
      expect(response.body).to.have.property('produtos');
      expect(response.body.produtos).to.be.an('array');

      if (response.body.produtos.length > 0) {
        expect(response.body.produtos[0]).to.have.all.keys(
          'nome',
          'preco',
          'descricao',
          'quantidade',
          '_id'
        );
      }
    });
  });

  it('[TC032] deve criar carrinho com produto cadastrado e cancelar a compra', () => {
    const produto = generateProduto();

    cy.request({
      method: 'POST',
      url: `${Routes.apiUrl()}${Routes.api.produtos}`,
      headers: {
        Authorization: token
      },
      body: produto
    }).then((produtoResponse) => {
      expect(produtoResponse.status).to.eq(201);
      produtoId = produtoResponse.body._id;

      cy.request({
        method: 'POST',
        url: `${Routes.apiUrl()}${Routes.api.carrinhos}`,
        headers: {
          Authorization: token
        },
        body: {
          produtos: [
            {
              idProduto: produtoId,
              quantidade: 1
            }
          ]
        }
      }).then((carrinhoResponse) => {
        expect(carrinhoResponse.status).to.eq(201);
        expect(carrinhoResponse.body).to.have.property('message', Messages.Api.carrinhos.cadastroSucesso);
        expect(carrinhoResponse.body).to.have.property('_id');

        cy.request({
          method: 'DELETE',
          url: `${Routes.apiUrl()}${Routes.api.carrinhos}/cancelar-compra`,
          headers: {
            Authorization: token
          }
        }).then((cancelarResponse) => {
          expect(cancelarResponse.status).to.eq(200);
          expect(cancelarResponse.body).to.have.property(
            'message',
            Messages.Api.carrinhos.cancelamentoSucesso
          );
        });
      });
    });
  });
});