const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

describe('Mongoose Schema Validation', () => {
  it('User schema rejects invalid email and short password', () => {
    const user = new User({
      name: 'Mahjbeen',
      email: 'not-an-email',
      password: '123',
    });
    const err = user.validateSync();
    assert.ok(err.errors.email);
    assert.ok(err.errors.password);
  });

  it('User schema accepts valid user with default role user', () => {
    const user = new User({
      name: 'Mahjbeen',
      email: 'mahjbeen@example.com',
      password: 'Password123',
    });
    const err = user.validateSync();
    assert.equal(err, undefined);
    assert.equal(user.role, 'user');
  });

  it('Product schema rejects negative price and negative stock', () => {
    const product = new Product({
      name: 'Test Item',
      description: 'Test description',
      price: -10,
      category: 'Electronics',
      image: 'https://example.com/img.jpg',
      stock: -2,
    });
    const err = product.validateSync();
    assert.ok(err.errors.price);
    assert.ok(err.errors.stock);
  });

  it('Cart schema requires valid user ObjectId and quantity >= 1', () => {
    const cart = new Cart({
      user: new mongoose.Types.ObjectId(),
      items: [{ product: new mongoose.Types.ObjectId(), quantity: 0 }],
    });
    const err = cart.validateSync();
    assert.ok(err);
  });

  it('Order schema defaults status to Pending and rejects empty items', () => {
    const order = new Order({
      user: new mongoose.Types.ObjectId(),
      items: [],
      shippingAddress: {
        fullName: 'Mahjbeen',
        address: '123 Main St',
        city: 'Lahore',
        postalCode: '54000',
        country: 'Pakistan',
        phone: '+923001234567',
      },
      totalAmount: 100,
    });
    assert.equal(order.status, 'Pending');
    const err = order.validateSync();
    assert.ok(err.errors.items);
  });
});
