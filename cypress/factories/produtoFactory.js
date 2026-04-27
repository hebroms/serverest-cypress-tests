let faker;
try {
  faker = require('faker-br');
} catch (e) {
  console.warn('faker-br não disponível, usando Date.now() como fallback');
}

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateProduto(overrides = {}) {
  const timestamp = Date.now();
  
  const defaultProduto = {
    nome: `TV ${timestamp}`,
    preco: getRandomInt(500, 3000),
    descricao: 'Produto criado via teste automatizado',
    quantidade: getRandomInt(5, 50)
  };

  return { ...defaultProduto, ...overrides };
}

module.exports = {
  generateProduto
};