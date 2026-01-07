import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    stock: 50,
    featured: true,
    tags: ["audio", "wireless", "noise-cancelling"],
  },
  {
    name: "Running Shoes",
    description: "Professional running shoes with advanced cushioning technology",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Sports",
    stock: 75,
    featured: true,
    tags: ["shoes", "sports", "running"],
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with fitness tracking and notifications",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    stock: 40,
    featured: true,
    tags: ["smartwatch", "fitness", "electronics"],
  },
  {
    name: "Winter Jacket",
    description: "Comfortable and warm winter jacket for cold weather",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500",
    category: "Clothing",
    stock: 60,
    featured: false,
    tags: ["jacket", "winter", "clothing"],
  },
  {
    name: "Yoga Mat",
    description: "Non-slip eco-friendly yoga mat for home or gym use",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    category: "Sports",
    stock: 100,
    featured: false,
    tags: ["yoga", "fitness", "mat"],
  },
  {
    name: "Coffee Maker",
    description: "Programmable coffee maker with thermal carafe",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500",
    category: "Home & Garden",
    stock: 45,
    featured: true,
    tags: ["coffee", "kitchen", "appliances"],
  },
  {
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness and USB charging",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500",
    category: "Home & Garden",
    stock: 55,
    featured: false,
    tags: ["lamp", "lighting", "desk"],
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable waterproof Bluetooth speaker with 12-hour battery",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    category: "Electronics",
    stock: 70,
    featured: false,
    tags: ["speaker", "bluetooth", "audio"],
  },
  {
    name: "Phone Case",
    description: "Durable protective phone case with shock absorption",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1592286927505-1def25815f1d?w=500",
    category: "Electronics",
    stock: 150,
    featured: false,
    tags: ["case", "protection", "phone"],
  },
  {
    name: "Backpack",
    description: "Spacious travel backpack with multiple compartments",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Sports",
    stock: 80,
    featured: false,
    tags: ["backpack", "travel", "storage"],
  },
];

async function main() {
  console.log("🌱 Starting database seed...");

  try {
    // Check existing products
    const existing = await prisma.product.count();
    if (existing > 0) {
      console.log(`⚠️  Database already has ${existing} products. Skipping delete.`);
    }

    // Create new products (skip duplicates)
    let count = 0;
    for (const product of products) {
      try {
        const created = await prisma.product.create({
          data: product,
        });
        console.log(`✅ Created product: ${created.name}`);
        count++;
      } catch (err: any) {
        if (err.code === 'P2002') {
          console.log(`⏭️  Skipped duplicate: ${product.name}`);
        } else {
          throw err;
        }
      }
    }

    console.log("\n🎉 Seed completed successfully!");
    console.log(`📦 Total new products added: ${count}`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
