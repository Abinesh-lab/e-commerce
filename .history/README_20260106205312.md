# E-Commerce Application

A full-stack e-commerce application built with Next.js 14, Prisma, MongoDB, NextAuth.js, and Stripe.

## Features

### User Features
- 🔐 User authentication (Register/Login with JWT via NextAuth.js)
- 🛍️ Browse products with search and category filters
- 🛒 Shopping cart functionality
- 💳 Checkout with Stripe payment integration
- 📦 Order history and tracking
- 🎨 Responsive design with Tailwind CSS

### Admin Features
- 📊 Dashboard with sales statistics
- ➕ Add, update, and delete products
- 📋 Manage orders and update order statuses
- 👥 View customer information

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe (test mode)
- **State Management**: Zustand
- **UI Components**: React Icons, React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or cloud)
- Stripe account for payment processing

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd e-commerce
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit the `.env` file with your credentials:
```env
DATABASE_URL="mongodb://localhost:27017/ecommerce"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_key"
STRIPE_SECRET_KEY="sk_test_your_key"
```

4. Set up the database
```bash
npx prisma generate
npx prisma db push
```

5. (Optional) Seed the database with sample data
```bash
npm run seed
```

6. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ecommerce-app/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/     # Product endpoints
│   │   ├── orders/       # Order endpoints
│   │   └── cart/         # Cart endpoints
│   ├── admin/            # Admin dashboard pages
│   ├── products/         # Product pages
│   ├── cart/             # Shopping cart page
│   ├── checkout/         # Checkout page
│   ├── orders/           # Order pages
│   ├── auth/             # Auth pages (signin/register)
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # Reusable components
├── lib/                  # Utility functions and configurations
│   ├── prisma.ts        # Prisma client
│   ├── auth.ts          # NextAuth configuration
│   ├── stripe.ts        # Stripe configuration
│   └── store.ts         # Zustand store
├── prisma/
│   └── schema.prisma    # Database schema
└── middleware.ts        # Route protection middleware
```

## Database Schema

### Models:
- **User**: User accounts with role-based access (USER/ADMIN)
- **Product**: Product catalog with inventory
- **Order**: Customer orders with items and shipping
- **OrderItem**: Individual items in orders
- **CartItem**: Shopping cart items

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Products
- `GET /api/products` - Get all products (with filters)
- `POST /api/products` - Create product (Admin)
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product (Admin)
- `DELETE /api/products/[id]` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details
- `PUT /api/orders/[id]` - Update order status (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[id]` - Update cart item
- `DELETE /api/cart/[id]` - Remove cart item

### Payment
- `POST /api/create-payment-intent` - Create Stripe payment intent

## Creating an Admin User

To create an admin user, you'll need to manually update the database:

1. Register a new user through the app
2. Connect to your MongoDB database
3. Update the user's role to 'ADMIN':

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "ADMIN" } }
)
```

## Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Dashboard
3. Add keys to `.env` file
4. Use test cards for development:
   - Success: `4242 4242 4242 4242`
   - Any future expiry date and CVC

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Make sure to:
- Set all environment variables
- Run `prisma generate` during build
- Configure MongoDB connection string

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@shophub.com or open an issue in the repository.
