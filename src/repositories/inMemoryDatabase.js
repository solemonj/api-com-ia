const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Purchase = require('../models/Purchase');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('REPOSITORY');

const database = {
  users: [],
  products: [],
  purchases: [],
  counters: {
    userId: 1,
    productId: 1,
    purchaseId: 1,
  },
};

function seedDatabase() {
  log.info('repository.db.seed_started', 'Iniciando carga inicial do banco de dados em memória.');

  database.users = [];
  database.products = [];
  database.purchases = [];
  database.counters = {
    userId: 1,
    productId: 1,
    purchaseId: 1,
  };

  const defaultPasswordHash = bcrypt.hashSync('Senha@123', 8);

  const seedUsers = [
    { name: 'Ana Silva', email: 'ana.silva@email.com', passwordHash: defaultPasswordHash },
    { name: 'Bruno Costa', email: 'bruno.costa@email.com', passwordHash: defaultPasswordHash },
    { name: 'Carla Mendes', email: 'carla.mendes@email.com', passwordHash: defaultPasswordHash },
  ];

  seedUsers.forEach((u) => {
    database.users.push(
      new User({
        id: database.counters.userId++,
        name: u.name,
        email: u.email,
        passwordHash: u.passwordHash,
      })
    );
  });

  const seedProducts = [
    {
      name: 'Arroz Tipo 1 5kg',
      description: 'Arroz branco longo fino pacote de 5kg',
      price: 28.9,
      stock: 50,
    },
    {
      name: 'Feijão Carioca 1kg',
      description: 'Feijão carioca tipo 1 pacote de 1kg',
      price: 8.5,
      stock: 80,
    },
    {
      name: 'Café Torrado e Moído 500g',
      description: 'Café tradicional torra média pacote de 500g',
      price: 19.9,
      stock: 40,
    },
    {
      name: 'Leite Integral 1L',
      description: 'Leite UHT integral caixa de 1 litro',
      price: 5.4,
      stock: 100,
    },
    {
      name: 'Azeite Extra Virgem 500ml',
      description: 'Azeite de oliva extra virgem garrafa de 500ml',
      price: 42.0,
      stock: 25,
    },
    {
      name: 'Macarrão Espaguete 500g',
      description: 'Massa de sêmola espaguete nº 8 pacote de 500g',
      price: 4.8,
      stock: 60,
    },
  ];

  seedProducts.forEach((p) => {
    database.products.push(
      new Product({
        id: database.counters.productId++,
        ...p,
      })
    );
  });

  const seedPurchases = [
    {
      userId: 1,
      items: [
        {
          productId: 1,
          productName: 'Arroz Tipo 1 5kg',
          unitPrice: 28.9,
          quantity: 2,
          subtotal: 57.8,
        },
        {
          productId: 2,
          productName: 'Feijão Carioca 1kg',
          unitPrice: 8.5,
          quantity: 3,
          subtotal: 25.5,
        },
        {
          productId: 3,
          productName: 'Café Torrado e Moído 500g',
          unitPrice: 19.9,
          quantity: 2,
          subtotal: 39.8,
        },
      ],
      totalAmount: 123.1,
    },
    {
      userId: 2,
      items: [
        {
          productId: 4,
          productName: 'Leite Integral 1L',
          unitPrice: 5.4,
          quantity: 6,
          subtotal: 32.4,
        },
        {
          productId: 5,
          productName: 'Azeite Extra Virgem 500ml',
          unitPrice: 42.0,
          quantity: 1,
          subtotal: 42.0,
        },
      ],
      totalAmount: 74.4,
    },
    {
      userId: 1,
      items: [
        {
          productId: 6,
          productName: 'Macarrão Espaguete 500g',
          unitPrice: 4.8,
          quantity: 4,
          subtotal: 19.2,
        },
        {
          productId: 5,
          productName: 'Azeite Extra Virgem 500ml',
          unitPrice: 42.0,
          quantity: 1,
          subtotal: 42.0,
        },
      ],
      totalAmount: 61.2,
    },
  ];

  seedPurchases.forEach((purchaseData) => {
    database.purchases.push(
      new Purchase({
        id: database.counters.purchaseId++,
        ...purchaseData,
      })
    );
  });

  log.info('repository.db.seed_completed', 'Banco de dados em memória populado com sucesso.', {
    usersCount: database.users.length,
    productsCount: database.products.length,
    purchasesCount: database.purchases.length,
  });
}

seedDatabase();

module.exports = {
  database,
  seedDatabase,
};
