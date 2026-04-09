# Product API Server

A simple Express.js server that accepts product data via POST requests.

## Endpoints

### POST `/api/add-product`
Add a new product to the in-memory array.

**Request body:**
```json
{
  "name": "Product Name",
  "price": 19.99
}
