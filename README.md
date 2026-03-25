# MMO Front - Medical Marketplace

This is a Next.js medical equipment marketplace application with a complete backend API implementation.

## Features

- **Product Catalog**: Browse medical equipment by categories
- **Product Search**: Search for products by name, description, or keywords
- **User Authentication**: Login/registration system with JWT tokens
- **Shopping Cart**: Add products to cart and manage quantities
- **Order Management**: Place orders and track delivery
- **Seller Profiles**: Seller information and product listings
- **Responsive Design**: Mobile-friendly interface

## Backend API

The backend provides RESTful API endpoints for:

### Authentication
- `POST /api/v2/auth/check` - Check if email is registered
- `POST /api/v2/auth/login` - User login
- `POST /api/v2/auth/register` - User registration

### User Management
- `GET /api/v1/profile` - Get user profile (requires authentication)

### Categories
- `GET /api/v1/category/roots` - Get root categories
- `GET /api/v1/category/tree` - Get full category tree

### Products
- `GET /api/v1/product/popular` - Get popular products
- `GET /api/v1/product/detailed/[id]` - Get detailed product information
- `GET /api/v1/product/similar/[id]` - Get similar products
- `GET /api/v1/product/search` - Search products
- `GET /api/v1/product/getByCategoryPaginated/[id]` - Get products by category

### Delivery
- `GET /api/v1/delivery/cities` - Get cities for delivery
- `GET /api/v1/delivery/tariff-list` - Get delivery tariffs

## Database

The application uses SQLite with Prisma ORM. The database includes:

- **Users**: Customer and seller accounts
- **Categories**: Hierarchical product categories
- **Products**: Medical equipment with images and descriptions
- **Orders**: Order management system
- **Cities**: Delivery cities
- **Delivery Tariffs**: Shipping costs

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Set up local database:
```bash
# Use local SQLite database
npm run db:local
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Vercel Deployment

For production deployment to Vercel, see [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

Quick deployment steps:
1. Set up PostgreSQL database
2. Configure environment variables in Vercel
3. Deploy via Vercel CLI or GitHub integration
4. Run database migrations

## Sample Data

The database is seeded with:

- **Test Users**:
  - Customer: `customer@example.com` / `password123`
  - Seller: `seller@example.com` / `password123`

- **Categories**: Medical equipment categories with hierarchical structure
- **Products**: Sample medical equipment (Ultrasound machines)
- **Cities**: Major cities in Kazakhstan
- **Delivery Tariffs**: Sample shipping costs

## API Usage Examples

### Login
```javascript
const response = await fetch('/api/v2/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'customer@example.com',
    password: 'password123'
  })
});
const { token } = await response.json();
```

### Get Products
```javascript
const products = await fetch('/api/v1/product/popular?perPage=10&page=1');
const data = await products.json();
```

### Search Products
```javascript
const results = await fetch('/api/v1/product/search?name=ultrasound');
const products = await results.json();
```

## Project Structure

```
├── app/
│   ├── api/                 # API routes
│   │   ├── v1/             # API v1 endpoints
│   │   └── v2/             # API v2 endpoints
│   └── (mainLayout)/       # Frontend pages
├── components/             # React components
├── lib/                   # Utility libraries
│   ├── db.ts              # Database connection
│   └── auth.ts            # Authentication utilities
├── prisma/                # Database schema and migrations
├── store/                 # Zustand state management
└── types.ts               # TypeScript type definitions
```

## Development

- Frontend: Next.js 14 with TypeScript
- Backend: Next.js API routes
- Database: SQLite with Prisma ORM
- Authentication: JWT tokens
- State Management: Zustand
- Styling: SCSS modules

## Production Deployment

For production deployment:

1. Change the JWT secret in environment variables
2. Use a production database (PostgreSQL recommended)
3. Set up proper CORS policies
4. Configure HTTPS
5. Set up image storage (AWS S3, Cloudinary, etc.)
6. Configure proper error logging and monitoring