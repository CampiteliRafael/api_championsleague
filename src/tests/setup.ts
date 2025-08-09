// Configuração global para os testes
process.env.NODE_ENV = 'test';
process.env.PORT = '0'; // Usar porta aleatória para testes

// Configurar timeout para testes
jest.setTimeout(10000);