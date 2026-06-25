# CodeVector Product API

A lightweight Express and MongoDB API for fetching paginated product data with cursor-based pagination.

## Features

- Fetch products from MongoDB
- Filter by category
- Cursor-based pagination
- Snapshot support for consistent historical reads
- Seed script for generating sample product data

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- Docker Compose

## Prerequisites

- Node.js 18+
- Docker Desktop (for MongoDB)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
MONGODB_URI=mongodb://YOUR_USER_NAME:YOUR_PASSWORD@localhost:27017/YOUR_DB_NAME?authSource=admin
PORT=5000
```

3. Start MongoDB with Docker:

```bash
docker compose up -d
```

4. Seed the database with sample products:

```bash
npm run seed
```

5. Start the server:

```bash
npm run dev
```

The API will be available at `http://localhost:4000`.

## API Endpoints

### GET /api/products

Fetch products with optional filtering and pagination.

#### Query Parameters

- `category` — filter by product category
- `limit` — number of items per page (default: `20`, max: `100`)
- `cursor` — cursor returned from the previous response
- `snapshot` — ISO date for a snapshot view of products

#### Example Request

```bash
curl "http://localhost:4000/api/products?category=electronics&limit=10"
```

#### Example Response

```json
{
  "success": true,
  "message": "Products fetched successfully",
  "data": {
    "items": [
      {
        "_id": "6854d0f2b1f2d9fcb7c12345",
        "name": "Product 1",
        "category": "electronics",
        "price": 123.45,
        "createdAt": "2026-06-25T00:00:00.000Z",
        "updatedAt": "2026-06-25T00:00:00.000Z"
      }
    ],
    "pagination": {
      "limit": 10,
      "hasNextPage": true,
      "nextCursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA2LTI1VDAwOjAwOjAwLjAwMFoiLCJpZCI6IjY4NTRkMGYyYjFmMmQ5ZmNiN2MxMjM0NSJ9",
      "snapshot": "2026-06-25T00:00:00.000Z"
    }
  }
}
```

## Available Scripts

- `npm start` — start the server
- `npm run dev` — start the server with nodemon
- `npm run db:up` — start MongoDB container
- `npm run db:down` — stop MongoDB container
- `npm run seed` — populate the database with sample products

## Project Structure

```text
src/
  app.js
  common/
    config/db.js
    utils/
  modules/
    product/
      product.controller.js
      product.model.js
      product.routes.js
      product.service.js
scripts/
  seedProducts.js
```

### Live Links

- Home: [https://codevector-product-api-g3wu.onrender.com/](https://codevector-product-api-g3wu.onrender.com/)
- Products: [https://codevector-product-api-g3wu.onrender.com/api/products/](https://codevector-product-api-g3wu.onrender.com/api/products/)
- Products with filters: [https://codevector-product-api-g3wu.onrender.com/api/products/?category=electronics&limit=4&cursor=eyJjcmVhdGVkQXQiOiIyMDI2LTA2LTI1VDE3OjM1OjU2LjI4NVoiLCJpZCI6IjZhM2Q2NmZjZjliODUyOTUzOWE1MGRmZSJ9&snapshot=2026-06-25T18:18:46.342Z](https://codevector-product-api-g3wu.onrender.com/api/products/?category=electronics&limit=4&cursor=eyJjcmVhdGVkQXQiOiIyMDI2LTA2LTI1VDE3OjM1OjU2LjI4NVoiLCJpZCI6IjZhM2Q2NmZjZjliODUyOTUzOWE1MGRmZSJ9&snapshot=2026-06-25T18:18:46.342Z)
