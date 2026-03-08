# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer {token}
```

---

## Auth Endpoints

### 1. Signup
**Endpoint:** `POST /auth/signup`  
**Authentication:** Not required  
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "staff"  // optional, defaults to 'staff'
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "staff",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. Login
**Endpoint:** `POST /auth/login`  
**Authentication:** Not required  
**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "staff",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Get Profile
**Endpoint:** `GET /auth/profile`  
**Authentication:** Required (any role)  
**Query Parameters:** None  

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "staff"
  }
}
```

---

## Product Endpoints

### 1. Get All Products
**Endpoint:** `GET /products`  
**Authentication:** Required (any role)  
**Query Parameters:** None  

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Laptop",
      "price": 50000,
      "gstPercentage": 18,
      "stock": 10,
      "lowStockAlert": false,
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Admin"
      },
      "createdAt": "2025-02-17T10:30:00.000Z",
      "updatedAt": "2025-02-17T10:30:00.000Z"
    }
  ]
}
```

### 2. Get Single Product
**Endpoint:** `GET /products/:id`  
**Authentication:** Required (any role)  
**URL Parameters:** 
- `id` (string, required) - Product ID

**Response (200 OK):** [Same as individual product in Get All Products]

### 3. Create Product
**Endpoint:** `POST /products`  
**Authentication:** Required (Admin only)  
**Body:**
```json
{
  "name": "Laptop",
  "price": 50000,
  "gstPercentage": 18,
  "stock": 10
}
```

**Response (201 Created):** [Same as individual product in Get All Products]

### 4. Update Product
**Endpoint:** `PUT /products/:id`  
**Authentication:** Required (Admin only)  
**URL Parameters:**
- `id` (string, required) - Product ID

**Body:** (All fields optional)
```json
{
  "name": "Updated Laptop",
  "price": 55000,
  "gstPercentage": 18,
  "stock": 12
}
```

**Response (200 OK):** [Same as individual product in Get All Products]

### 5. Delete Product
**Endpoint:** `DELETE /products/:id`  
**Authentication:** Required (Admin only)  
**URL Parameters:**
- `id` (string, required) - Product ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": { /* deleted product */ }
}
```

---

## Sale Endpoints

### 1. Get All Sales
**Endpoint:** `GET /sales`  
**Authentication:** Required (any role)  

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "products": [
        {
          "productId": "507f1f77bcf86cd799439012",
          "productName": "Laptop",
          "quantity": 1,
          "price": 50000,
          "gstPercentage": 18,
          "subtotal": 50000,
          "gstAmount": 9000,
          "total": 59000
        }
      ],
      "totalAmount": 50000,
      "totalGSTAmount": 9000,
      "finalAmount": 59000,
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Staff Member"
      },
      "saleDate": "2025-02-17T10:30:00.000Z",
      "createdAt": "2025-02-17T10:30:00.000Z"
    }
  ]
}
```

### 2. Get Single Sale
**Endpoint:** `GET /sales/:id`  
**Authentication:** Required (any role)  
**URL Parameters:**
- `id` (string, required) - Sale ID

**Response (200 OK):** [Same as individual sale in Get All Sales]

### 3. Create Sale
**Endpoint:** `POST /sales`  
**Authentication:** Required (Staff & Admin)  
**Body:**
```json
{
  "products": [
    {
      "productId": "507f1f77bcf86cd799439012",
      "quantity": 2
    },
    {
      "productId": "507f1f77bcf86cd799439014",
      "quantity": 1
    }
  ]
}
```

**Response (201 Created):** [Same as individual sale in Get All Sales]

**Error Responses:**
- 404: Product not found
- 400: Insufficient stock

### 4. Delete Sale
**Endpoint:** `DELETE /sales/:id`  
**Authentication:** Required (Admin only)  
**URL Parameters:**
- `id` (string, required) - Sale ID

**Note:** Deleting a sale restores product stock

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Sale deleted successfully"
}
```

---

## Report Endpoints (Admin Only)

### 1. Daily Sales Report
**Endpoint:** `GET /reports/daily`  
**Authentication:** Required (Admin only)  
**Query Parameters:**
- `date` (optional, YYYY-MM-DD) - Default: today

**Response (200 OK):**
```json
{
  "success": true,
  "date": "2025-02-17",
  "data": {
    "totalSales": 15,
    "totalRevenue": 750000,
    "totalGST": 135000,
    "totalBeforeGST": 615384.62
  }
}
```

### 2. Monthly Sales Report
**Endpoint:** `GET /reports/monthly`  
**Authentication:** Required (Admin only)  
**Query Parameters:**
- `month` (optional, YYYY-MM) - Default: current month

**Response (200 OK):**
```json
{
  "success": true,
  "month": "2025-02",
  "data": {
    "totalSales": 150,
    "totalRevenue": 7500000,
    "totalGST": 1350000,
    "totalBeforeGST": 6153846.15
  }
}
```

### 3. Overall Statistics
**Endpoint:** `GET /reports/overall-stats`  
**Authentication:** Required (Admin only)  

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalSales": 500,
    "totalRevenue": 25000000,
    "totalGST": 4500000,
    "totalBeforeGST": 20512820.51,
    "averageOrderValue": 50000
  }
}
```

### 4. Top Selling Products
**Endpoint:** `GET /reports/top-products`  
**Authentication:** Required (Admin only)  
**Query Parameters:**
- `limit` (optional, number) - Default: 10

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "productName": "Laptop",
      "totalQuantitySold": 50,
      "totalRevenue": 2950000,
      "totalGSTGenerated": 531000,
      "averagePrice": 50000,
      "numberOfSales": 50
    }
  ]
}
```

### 5. Sales by Date Range
**Endpoint:** `GET /reports/sales-by-range`  
**Authentication:** Required (Admin only)  
**Query Parameters:**
- `startDate` (required, YYYY-MM-DD)
- `endDate` (required, YYYY-MM-DD)

**Response (200 OK):**
```json
{
  "success": true,
  "startDate": "2025-02-01",
  "endDate": "2025-02-17",
  "data": [
    {
      "_id": "2025-02-17",
      "totalSales": 15,
      "totalRevenue": 750000,
      "totalGST": 135000
    }
  ]
}
```

### 6. Low Stock Products
**Endpoint:** `GET /reports/low-stock`  
**Authentication:** Required (Admin only)  

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Laptop",
      "price": 50000,
      "gstPercentage": 18,
      "stock": 2
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please fill in all fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided. Please login."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error",
  "error": "..."
}
```

---

## Request/Response Headers

**Request Headers:**
```
Content-Type: application/json
Authorization: Bearer {token}
```

**Response Headers:**
```
Content-Type: application/json
Access-Control-Allow-Origin: http://localhost:3000
```

---

## Rate Limiting
Currently not implemented. Consider adding for production.

## Pagination
Currently not implemented. Consider adding for large datasets.
