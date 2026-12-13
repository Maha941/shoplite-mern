const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

dotenv.config();

const SAMPLE_PRODUCTS = [
  {
    name: 'Studio Wireless ANC Headphones',
    category: 'Electronics',
    price: 129.99,
    stock: 18,
    rating: 4.8,
    numReviews: 124,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description:
      'Over-ear wireless headphones with hybrid active noise cancellation, 40-hour battery life, and ultra-soft memory foam ear cushions built for all-day focus.',
  },
  {
    name: 'Minimalist Chrono Watch',
    category: 'Accessories',
    price: 89.5,
    stock: 12,
    rating: 4.7,
    numReviews: 86,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description:
      'Brushed stainless steel case paired with a sapphire-coated mineral glass face and genuine Italian leather strap. Water-resistant up to 50 meters.',
  },
  {
    name: 'AeroRun Knit Sneakers',
    category: 'Fashion',
    price: 74.0,
    stock: 25,
    rating: 4.6,
    numReviews: 210,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    description:
      'Breathable engineered mesh upper with responsive dual-density EVA cushioning. Lightweight everyday runners designed for comfort on city streets.',
  },
  {
    name: 'Nordic Ceramic Desk Lamp',
    category: 'Home & Living',
    price: 54.0,
    stock: 9,
    rating: 4.9,
    numReviews: 63,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description:
      'Matte ceramic base with warm-diffusing linen shade and 3-stage touch dimmer. Ideal for bedside tables, study desks, and cozy reading corners.',
  },
  {
    name: 'Compact Mechanical Keyboard 75%',
    category: 'Electronics',
    price: 99.0,
    stock: 14,
    rating: 4.8,
    numReviews: 152,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description:
      'Hot-swappable 75% mechanical keyboard with tactile switches, PBT keycaps, and tri-mode wireless connectivity for Mac and Windows.',
  },
  {
    name: 'Everyday Canvas Tote Bag',
    category: 'Fashion',
    price: 32.0,
    stock: 30,
    rating: 4.5,
    numReviews: 47,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    description:
      'Heavyweight 16oz organic cotton canvas tote with reinforced shoulder straps, interior laptop sleeve, and zippered pocket for daily essentials.',
  },
  {
    name: 'Insulated Matte Tumbler 600ml',
    category: 'Home & Living',
    price: 24.99,
    stock: 40,
    rating: 4.7,
    numReviews: 98,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description:
      'Double-wall vacuum insulated stainless steel bottle that keeps beverages cold for 24 hours or hot for 12 hours with a leak-proof lid.',
  },
  {
    name: 'Polarized Aviator Sunglasses',
    category: 'Accessories',
    price: 45.0,
    stock: 0,
    rating: 4.4,
    numReviews: 39,
    featured: false,
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    description:
      'Classic UV400 polarized lenses housed in a featherlight titanium-alloy frame for glare-free driving and outdoor clarity.',
  },
];

const seedDatabase = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.error('Cannot seed without a valid MONGO_URI in server/.env');
    process.exit(1);
  }

  try {
    await Promise.all([
      Order.deleteMany({}),
      Cart.deleteMany({}),
      Product.deleteMany({}),
      User.deleteMany({}),
    ]);

    await User.create([
      {
        name: 'Admin User',
        email: 'admin@shoplite.com',
        password: 'Admin@123',
        role: 'admin',
      },
      {
        name: 'Demo Shopper',
        email: 'user@shoplite.com',
        password: 'User@123',
        role: 'user',
      },
    ]);

    await Product.insertMany(SAMPLE_PRODUCTS);

    console.log('Database seeded successfully with 2 users and 8 products.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedDatabase();
