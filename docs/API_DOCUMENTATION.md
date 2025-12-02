# 📡 API DOCUMENTATION

## Base Information

**Base URL:** `http://localhost:5000/api/v1` (Development)  
**Production URL:** `https://api.unimart.edu/api/v1`  
**Content-Type:** `application/json`  
**Authentication:** Bearer JWT Token

---

## 🔐 Authentication

### Register User
Create a new user account.

**Endpoint:** `POST /auth/register`  
**Access:** Public

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "SecurePass123",
  "firstName": "John",
  "lastName": "Doe",
  "studentId": "2024001"
}
```

**Response:** `201 Created`
```json
{
  "status": "success",
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "student@university.edu",
      "firstName": "John",
      "lastName": "Doe",
      "role": "student"
    }
  }
}
```

---

### Login
Authenticate existing user.

**Endpoint:** `POST /auth/login`  
**Access:** Public

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "SecurePass123"
}
```

**Response:** `200 OK`
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "student@university.edu",
      "firstName": "John",
      "lastName": "Doe",
      "role": "student"
    }
  }
}
```

---

### Get Current User
Retrieve authenticated user profile.

**Endpoint:** `GET /auth/me`  
**Access:** Private  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "email": "student@university.edu",
      "first_name": "John",
      "last_name": "Doe",
      "student_id": "2024001",
      "role": "student",
      "phone": null,
      "email_verified": false,
      "created_at": "2024-12-01T10:00:00.000Z"
    }
  }
}
```

---

## 📦 Products

### Get All Products
Retrieve product listing with optional filters.

**Endpoint:** `GET /products`  
**Access:** Public

**Query Parameters:**
- `category` (string): Filter by category slug
- `search` (string): Search in name and description
- `minPrice` (number): Minimum price filter
- `maxPrice` (number): Maximum price filter
- `isRentable` (boolean): Show only rentable items
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)

**Example:** `GET /products?category=textbooks&page=1&limit=20`

**Response:** `200 OK`
```json
{
  "status": "success",
  "results": 20,
  "data": {
    "products": [
      {
        "id": 1,
        "name": "Introduction to Computer Science",
        "slug": "intro-to-cs",
        "sku": "CS101-2024",
        "category_id": 1,
        "category_name": "Textbooks",
        "description": "Comprehensive introduction to CS fundamentals...",
        "price": 899.99,
        "compare_at_price": 1200.00,
        "stock_quantity": 50,
        "isbn": "978-0-13-467835-7",
        "author": "John Smith",
        "publisher": "Tech Press",
        "is_rentable": true,
        "rental_price": 299.99,
        "is_featured": true,
        "image_url": "https://example.com/images/cs101.jpg",
        "avg_rating": 4.5,
        "review_count": 23,
        "created_at": "2024-01-15T00:00:00.000Z"
      }
    ]
  }
}
```

---

### Get Product by ID
Get detailed product information.

**Endpoint:** `GET /products/:id`  
**Access:** Public

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "product": {
      "id": 1,
      "name": "Introduction to Computer Science",
      "slug": "intro-to-cs",
      "price": 899.99,
      "stock_quantity": 50,
      "avg_rating": 4.5,
      "review_count": 23
    }
  }
}
```

---

### Get Featured Products
Retrieve featured products for homepage.

**Endpoint:** `GET /products/featured`  
**Access:** Public  
**Query:** `?limit=10`

**Response:** `200 OK`

---

### Add Product Review
Submit a product review (authenticated users only).

**Endpoint:** `POST /products/:id/review`  
**Access:** Private  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "rating": 5,
  "title": "Excellent textbook!",
  "comment": "Very comprehensive and well-written. Highly recommend!"
}
```

**Response:** `201 Created`
```json
{
  "status": "success",
  "message": "Review added successfully",
  "data": {
    "review": {
      "id": 1,
      "product_id": 1,
      "user_id": 1,
      "rating": 5,
      "title": "Excellent textbook!",
      "comment": "Very comprehensive...",
      "created_at": "2024-12-01T10:00:00.000Z"
    }
  }
}
```

---

## 🛒 Shopping Cart

### Get Cart
Retrieve user's shopping cart.

**Endpoint:** `GET /cart`  
**Access:** Private  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "id": 1,
        "product_id": 1,
        "name": "Introduction to CS",
        "price": 899.99,
        "rental_price": 299.99,
        "quantity": 2,
        "is_rental": false,
        "stock_quantity": 50,
        "image_url": "https://...",
        "slug": "intro-to-cs"
      }
    ],
    "summary": {
      "total": 1799.98,
      "itemCount": 2
    }
  }
}
```

---

### Add to Cart
Add product to shopping cart.

**Endpoint:** `POST /cart`  
**Access:** Private  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2,
  "isRental": false
}
```

**Response:** `201 Created`
```json
{
  "status": "success",
  "message": "Item added to cart",
  "data": {
    "cartItem": {
      "id": 1,
      "user_id": 1,
      "product_id": 1,
      "quantity": 2,
      "is_rental": false
    }
  }
}
```

---

### Update Cart Item
Update quantity of cart item.

**Endpoint:** `PUT /cart/:id`  
**Access:** Private

**Request Body:**
```json
{
  "quantity": 3
}
```

**Response:** `200 OK`

---

### Remove from Cart
Remove item from cart.

**Endpoint:** `DELETE /cart/:id`  
**Access:** Private

**Response:** `200 OK`
```json
{
  "status": "success",
  "message": "Item removed from cart"
}
```

---

### Clear Cart
Remove all items from cart.

**Endpoint:** `DELETE /cart`  
**Access:** Private

**Response:** `200 OK`

---

## 📋 Orders

### Create Order
Place a new order.

**Endpoint:** `POST /orders`  
**Access:** Private

**Request Body:**
```json
{
  "items": [
    {
      "productId": 1,
      "name": "Intro to CS",
      "sku": "CS101",
      "quantity": 1,
      "price": 899.99,
      "isRental": false
    }
  ],
  "shippingAddress": {
    "fullName": "John Doe",
    "phone": "+639171234567",
    "addressLine1": "123 Main St",
    "city": "Manila",
    "postalCode": "1000"
  },
  "paymentMethod": "card"
}
```

**Response:** `201 Created`
```json
{
  "status": "success",
  "message": "Order placed successfully",
  "data": {
    "order": {
      "id": 1,
      "order_number": "ORD-1701234567-ABC123",
      "user_id": 1,
      "status": "pending",
      "subtotal": 899.99,
      "tax": 107.99,
      "shipping_fee": 100.00,
      "total": 1107.98,
      "created_at": "2024-12-01T10:00:00.000Z"
    }
  }
}
```

---

### Checkout from Cart
Convert cart to order.

**Endpoint:** `POST /orders/checkout`  
**Access:** Private

**Request Body:**
```json
{
  "shippingAddress": {
    "fullName": "John Doe",
    "phone": "+639171234567",
    "addressLine1": "123 Main St",
    "city": "Manila",
    "postalCode": "1000"
  },
  "paymentMethod": "card"
}
```

**Response:** `201 Created`

---

### Get My Orders
Retrieve user's order history.

**Endpoint:** `GET /orders`  
**Access:** Private

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page

**Response:** `200 OK`
```json
{
  "status": "success",
  "results": 5,
  "data": {
    "orders": [
      {
        "id": 1,
        "order_number": "ORD-1701234567-ABC123",
        "status": "delivered",
        "total": 1107.98,
        "item_count": 2,
        "created_at": "2024-11-15T10:00:00.000Z"
      }
    ]
  }
}
```

---

### Get Order by ID
Retrieve specific order details.

**Endpoint:** `GET /orders/:id`  
**Access:** Private

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "order": {
      "id": 1,
      "order_number": "ORD-1701234567-ABC123",
      "status": "delivered",
      "items": [
        {
          "id": 1,
          "productName": "Intro to CS",
          "quantity": 1,
          "price": 899.99
        }
      ]
    }
  }
}
```

---

### Cancel Order
Cancel a pending order.

**Endpoint:** `PUT /orders/:id/cancel`  
**Access:** Private

**Response:** `200 OK`
```json
{
  "status": "success",
  "message": "Order cancelled successfully"
}
```

---

## 👨‍💼 Admin Endpoints

### Get Dashboard Stats
Retrieve admin dashboard statistics.

**Endpoint:** `GET /admin/dashboard`  
**Access:** Admin Only

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "statistics": {
      "totalOrders": 150,
      "completedOrders": 120,
      "totalRevenue": 45000.00,
      "avgOrderValue": 375.00,
      "totalProducts": 250,
      "totalUsers": 500,
      "lowStockCount": 5
    },
    "lowStockProducts": [...],
    "recentOrders": [...]
  }
}
```

---

### Create Product (Admin)
Add new product to catalog.

**Endpoint:** `POST /admin/products`  
**Access:** Admin Only

**Request Body:**
```json
{
  "name": "Introduction to Programming",
  "slug": "intro-programming",
  "sku": "PROG101",
  "categoryId": 1,
  "description": "Learn programming basics...",
  "price": 799.99,
  "stockQuantity": 100,
  "isbn": "978-1-23-456789-0",
  "author": "Jane Smith"
}
```

**Response:** `201 Created`

---

### Update Product (Admin)
Modify existing product.

**Endpoint:** `PUT /admin/products/:id`  
**Access:** Admin Only

**Request Body:**
```json
{
  "price": 699.99,
  "stockQuantity": 150
}
```

**Response:** `200 OK`

---

### Delete Product (Admin)
Soft-delete a product.

**Endpoint:** `DELETE /admin/products/:id`  
**Access:** Admin Only

**Response:** `200 OK`

---

### Get All Orders (Admin)
View all orders with filters.

**Endpoint:** `GET /admin/orders`  
**Access:** Admin Only

**Query:** `?status=pending&page=1&limit=20`

**Response:** `200 OK`

---

### Update Order Status (Admin)
Change order status.

**Endpoint:** `PUT /admin/orders/:id/status`  
**Access:** Admin Only

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Status Values:** pending, processing, shipped, delivered, cancelled, refunded

**Response:** `200 OK`

---

### Update Inventory (Admin)
Adjust product stock.

**Endpoint:** `PUT /admin/inventory/:id`  
**Access:** Admin Only

**Request Body:**
```json
{
  "quantityChange": 50,
  "changeType": "restock"
}
```

**Change Types:** restock, sale, return, adjustment, damaged

**Response:** `200 OK`

---

### Sales Report (Admin)
Generate sales analytics.

**Endpoint:** `GET /admin/reports/sales`  
**Access:** Admin Only

**Query:** `?startDate=2024-01-01&endDate=2024-12-31`

**Response:** `200 OK`
```json
{
  "status": "success",
  "data": {
    "salesData": [
      {
        "date": "2024-12-01",
        "total_orders": 15,
        "revenue": 12500.00,
        "completed_orders": 12
      }
    ]
  }
}
```

---

## ❌ Error Responses

All errors follow this format:

```json
{
  "status": "error",
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

### HTTP Status Codes
- `200` OK - Request successful
- `201` Created - Resource created
- `400` Bad Request - Validation error
- `401` Unauthorized - Authentication required
- `403` Forbidden - Insufficient permissions
- `404` Not Found - Resource not found
- `500` Internal Server Error - Server error

---

## 🔒 Authentication

Include JWT token in Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Tokens expire after 7 days. Refresh by logging in again.

---

## 📊 Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Response when exceeded:**
```json
{
  "status": "error",
  "message": "Too many requests from this IP, please try again later."
}
```

---

## 🧪 Testing

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@university.edu","password":"Test123","firstName":"Test","lastName":"User"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@university.edu","password":"Test123"}'

# Get products (with token)
curl -X GET http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

**API Version:** 1.0.0  
**Last Updated:** December 2024
