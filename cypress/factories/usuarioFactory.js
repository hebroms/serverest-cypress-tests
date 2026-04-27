let faker;
try {
  faker = require('faker-br');
} catch (e) {
  console.warn('faker-br não disponível, usando Date.now() como fallback');
}

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomChar = (str) => str[getRandomInt(0, str.length - 1)];

function generateFirstName() {
  if (faker?.person?.firstName) return faker.person.firstName();
  const names = ['João', 'Maria', 'José', 'Ana', 'Paulo', 'Carla', 'Pedro', 'Lucas', 'Julia', 'Marcos'];
  return names[getRandomInt(0, names.length - 1)];
}

function generateLastName() {
  if (faker?.person?.lastName) return faker.person.lastName();
  const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Costa', 'Ferreira', 'Rodrigues', 'Almeida', 'Nascimento'];
  return lastNames[getRandomInt(0, lastNames.length - 1)];
}

function generateEmail(timestamp) {
  if (faker?.internet?.email) return faker.internet.email();
  const domains = ['teste.com', 'exemplo.com', 'demo.com', 'mail.com'];
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  const username = Array.from({ length: 8 }, () => getRandomChar(chars)).join('');
  return `${username}.${timestamp}@${domains[getRandomInt(0, domains.length - 1)]}`;
}

function generateUsuario(overrides = {}) {
  const timestamp = Date.now();
  
  const defaultUser = {
    nome: `${generateFirstName()} ${generateLastName()}`,
    email: generateEmail(timestamp),
    password: 'Teste@123',
    senha: 'Teste@123',
    administrador: 'false'
  };

  const usuario = { ...defaultUser, ...overrides };
  delete usuario.senha;
  return usuario;
}

function generateUsuarioAdmin(overrides = {}) {
  const timestamp = Date.now();
  
  const adminUser = {
    nome: `${generateFirstName()} ${generateLastName()}`,
    email: generateEmail(timestamp),
    password: 'Teste@123',
    administrador: 'true'
  };

  return { ...adminUser, ...overrides };
}

function generateLoginData(overrides = {}) {
  const timestamp = Date.now();
  
  const defaultLogin = {
    email: generateEmail(timestamp),
    password: 'Teste@123'
  };

  return { ...defaultLogin, ...overrides };
}

module.exports = {
  generateUsuario,
  generateUsuarioAdmin,
  generateLoginData
};