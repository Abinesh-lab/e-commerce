const { MongoClient } = require('mongodb');

const MONGO_URL = 'mongodb://localhost:27017';
const DB_NAME = 'ecommerce';
const COLLECTION_NAME = 'products';

const products = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    stock: 50,
    featured: true,
    rating: 4.5,
    reviews: 128,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Running Shoes",
    description: "Professional running shoes with advanced cushioning technology",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Sports",
    stock: 75,
    featured: true,
    rating: 4.7,
    reviews: 95,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with fitness tracking and notifications",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    stock: 40,
    featured: true,
    rating: 4.6,
    reviews: 156,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Winter Jacket",
    description: "Comfortable and warm winter jacket for cold weather",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500",
    category: "Clothing",
    stock: 60,
    featured: false,
    rating: 4.3,
    reviews: 72,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Yoga Mat",
    description: "Non-slip eco-friendly yoga mat for home or gym use",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    category: "Sports",
    stock: 100,
    featured: false,
    rating: 4.4,
    reviews: 143,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Coffee Maker",
    description: "Programmable coffee maker with thermal carafe",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500",
    category: "Home & Garden",
    stock: 45,
    featured: true,
    rating: 4.5,
    reviews: 88,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness and USB charging",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500",
    category: "Home & Garden",
    stock: 55,
    featured: false,
    rating: 4.2,
    reviews: 67,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable waterproof Bluetooth speaker with 12-hour battery",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    category: "Electronics",
    stock: 70,
    featured: false,
    rating: 4.6,
    reviews: 134,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Phone Case",
    description: "Durable protective phone case with shock absorption",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1592286927505-1def25815f1d?w=500",
    category: "Electronics",
    stock: 150,
    featured: false,
    rating: 4.1,
    reviews: 201,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Backpack",
    description: "Spacious travel backpack with multiple compartments",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Sports",
    stock: 80,
    featured: false,
    rating: 4.4,
    reviews: 110,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

async function seedProducts() {
  const client = new MongoClient(MONGO_URL);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    console.log('🌱 Adding 10 sample products...\n');

    let count = 0;
    for (const product of products) {
      try {
        await collection.insertOne(product);
        console.log(`✅ Added: ${product.name}`);
        count++;
      } catch (error) {
        console.log(`⏭️  Skipped: ${product.name} (may already exist)`);
      }
    }

    console.log(`\n🎉 Seeding completed!`);
    console.log(`📦 Total products added: ${count}`);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 Disconnected from MongoDB');
  }
}

seedProducts();
