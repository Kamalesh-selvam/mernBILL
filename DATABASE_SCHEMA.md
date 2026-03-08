# Database Schema Documentation

## MongoDB Collections

### 1. Users Collection

Stores user account information and authentication data.

**Collection Name:** `users`

**Schema Fields:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | MongoDB document ID |
| name | String | Yes | - | User's full name (2-100 chars) |
| email | String | Yes | - | User's email (unique, lowercase) |
| password | String | Yes | - | Hashed password (not returned in API) |
| role | String | No | 'staff' | User role: 'admin' or 'staff' |
| createdAt | Date | Yes | Current | Account creation timestamp |
| updatedAt | Date | Yes | Current | Last update timestamp |

**Indexes:**
- `email` (unique)

**Example Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Admin",
  "email": "admin@example.com",
  "password": "$2a$10$hashedpasswordhere...",
  "role": "admin",
  "createdAt": ISODate("2025-02-17T10:30:00.000Z"),
  "updatedAt": ISODate("2025-02-17T10:30:00.000Z")
}
```

**Constraints:**
- Email must be unique and valid format
- Role must be either 'admin' or 'staff'
- Password is hashed using bcryptjs with 10 salt rounds

---

### 2. Products Collection

Stores product information and inventory details.

**Collection Name:** `products`

**Schema Fields:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | MongoDB document ID |
| name | String | Yes | - | Product name (2-200 chars) |
| price | Number | Yes | - | Product price in INR (min: 0) |
| gstPercentage | Number | Yes | 18 | GST percentage (0-100) |
| stock | Number | Yes | - | Available quantity (min: 0) |
| createdBy | ObjectId | Yes | - | Reference to Admin who created it |
| createdAt | Date | Yes | Current | Creation timestamp |
| updatedAt | Date | Yes | Current | Last update timestamp |

**Indexes:**
- `name` (for search)
- `stock` (for low stock queries)

**Example Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Gaming Laptop",
  "price": 89999.99,
  "gstPercentage": 18,
  "stock": 15,
  "createdBy": ObjectId("507f1f77bcf86cd799439011"),
  "createdAt": ISODate("2025-02-17T10:30:00.000Z"),
  "updatedAt": ISODate("2025-02-17T11:45:00.000Z")
}
```

**Constraints:**
- Price must be > 0
- Stock must be >= 0
- GST percentage between 0-100
- createdBy must reference valid User (Admin)

**Relationships:**
- `createdBy` → Users collection (Admin)

---

### 3. Sales Collection

Stores all sales/billing records with product details and calculations.

**Collection Name:** `sales`

**Schema Fields:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | MongoDB document ID |
| products[] | Array | Yes | - | Array of sold products |
| products[].productId | ObjectId | Yes | - | Reference to Product |
| products[].productName | String | Yes | - | Product name at time of sale |
| products[].quantity | Number | Yes | - | Quantity sold (min: 1) |
| products[].price | Number | Yes | - | Unit price at time of sale |
| products[].gstPercentage | Number | Yes | - | GST % at time of sale |
| products[].subtotal | Number | Yes | - | quantity × price |
| products[].gstAmount | Number | Yes | - | subtotal × gstPercentage / 100 |
| products[].total | Number | Yes | - | subtotal + gstAmount |
| totalAmount | Number | Yes | - | Sum of all subtotals |
| totalGSTAmount | Number | Yes | - | Sum of all GST amounts |
| finalAmount | Number | Yes | - | totalAmount + totalGSTAmount |
| createdBy | ObjectId | Yes | - | Reference to Staff/Admin who created sale |
| saleDate | Date | Yes | Current | Sale timestamp |
| createdAt | Date | Yes | Current | Record creation timestamp |
| updatedAt | Date | Yes | Current | Last update timestamp |

**Indexes:**
- `saleDate` (for date range queries)
- `createdBy` (to find sales by user)
- `products.productId` (for product analysis)

**Example Document:**
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "products": [
    {
      "productId": ObjectId("507f1f77bcf86cd799439012"),
      "productName": "Gaming Laptop",
      "quantity": 1,
      "price": 89999.99,
      "gstPercentage": 18,
      "subtotal": 89999.99,
      "gstAmount": 16200.00,
      "total": 106199.99
    },
    {
      "productId": ObjectId("507f1f77bcf86cd799439014"),
      "productName": "Wireless Mouse",
      "quantity": 3,
      "price": 1500,
      "gstPercentage": 18,
      "subtotal": 4500,
      "gstAmount": 810,
      "total": 5310
    }
  ],
  "totalAmount": 94499.99,
  "totalGSTAmount": 17010.00,
  "finalAmount": 111509.99,
  "createdBy": ObjectId("507f1f77bcf86cd799439015"),
  "saleDate": ISODate("2025-02-17T14:30:00.000Z"),
  "createdAt": ISODate("2025-02-17T14:30:00.000Z"),
  "updatedAt": ISODate("2025-02-17T14:30:00.000Z")
}
```

**Constraints:**
- At least one product must be in the sale
- Quantity must be > 0
- All amounts must be >= 0
- createdBy must reference valid User (Staff/Admin)

**Relationships:**
- `products[].productId` → Products collection
- `createdBy` → Users collection

---

## Database Indexes

### Query Performance

**Users Collection:**
```javascript
db.users.createIndex({ email: 1 }, { unique: true })
```

**Products Collection:**
```javascript
db.products.createIndex({ name: 1 })
db.products.createIndex({ stock: 1 })
db.products.createIndex({ createdBy: 1 })
```

**Sales Collection:**
```javascript
db.sales.createIndex({ saleDate: 1 })
db.sales.createIndex({ createdBy: 1 })
db.sales.createIndex({ "products.productId": 1 })
db.sales.createIndex({ 
  saleDate: 1, 
  createdBy: 1 
})
```

---

## Data Relationships

### 1. User has many Products (created by)
- One Admin creates many products
- Products reference User via `createdBy`
- Relationship: 1:N (One-to-Many)

### 2. User has many Sales (created by)
- One Staff/Admin creates many sales
- Sales reference User via `createdBy`
- Relationship: 1:N (One-to-Many)

### 3. Sale contains many Products
- One sale has multiple products
- Products embedded in sale document
- Relationship: 1:N (Embedded)

### Entity Relationship Diagram
```
┌─────────────────────────────────┐
│           Users                 │
│  (Admin, Staff)                 │
├─────────────────────────────────┤
│ _id (PK)                        │
│ name                            │
│ email (UNIQUE)                  │
│ password                        │
│ role                            │
└──────────────┬──────────────────┘
               │
        ┌──────┴──────┐
        │             │
        │             │
    creates      creates
        │             │
        ↓             ↓
┌─────────────────────┐  ┌──────────────────┐
│  Products           │  │  Sales           │
├─────────────────────┤  ├──────────────────┤
│ _id (PK)            │  │ _id (PK)         │
│ name                │  │ products[] {FK}  │
│ price               │  │ totalAmount      │
│ gstPercentage       │  │ totalGSTAmount   │
│ stock               │  │ finalAmount      │
│ createdBy (FK) ─────┼→ │ createdBy (FK)───┤
└─────────────────────┘  │ saleDate         │
                         └──────────────────┘
```

---

## Aggregation Pipeline Examples

### Example 1: Daily Sales Report
```javascript
db.sales.aggregate([
  {
    $match: {
      saleDate: {
        $gte: ISODate("2025-02-17T00:00:00Z"),
        $lt: ISODate("2025-02-18T00:00:00Z")
      }
    }
  },
  {
    $group: {
      _id: null,
      totalSales: { $sum: 1 },
      totalRevenue: { $sum: "$finalAmount" },
      totalGST: { $sum: "$totalGSTAmount" },
      totalBeforeGST: { $sum: "$totalAmount" }
    }
  }
])
```

### Example 2: Top Selling Products
```javascript
db.sales.aggregate([
  { $unwind: "$products" },
  {
    $group: {
      _id: "$products.productName",
      totalQuantitySold: { $sum: "$products.quantity" },
      totalRevenue: { $sum: "$products.total" },
      totalGSTGenerated: { $sum: "$products.gstAmount" },
      averagePrice: { $avg: "$products.price" },
      numberOfSales: { $sum: 1 }
    }
  },
  { $sort: { totalQuantitySold: -1 } },
  { $limit: 10 }
])
```

### Example 3: Monthly Revenue
```javascript
db.sales.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$saleDate" },
        month: { $month: "$saleDate" }
      },
      totalRevenue: { $sum: "$finalAmount" },
      totalSales: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": -1, "_id.month": -1 } }
])
```

---

## Data Validation Rules

### User Validation
- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format, unique
- **Password**: Required, minimum 6 characters, hashed with bcryptjs
- **Role**: Optional, enum ['admin', 'staff'], defaults to 'staff'

### Product Validation
- **Name**: Required, 2-200 characters
- **Price**: Required, number > 0
- **GST Percentage**: Required, number 0-100, defaults to 18
- **Stock**: Required, number >= 0
- **Created By**: Required, valid User ObjectId (Admin)

### Sale Validation
- **Products**: Required, array with at least 1 item
- **Product Quantity**: Each >= 1
- **Final Amount**: Calculated, must be > 0
- **Created By**: Required, valid User ObjectId (Staff/Admin)
- **Sale Date**: Defaults to current timestamp

---

## Data Migration Commands

### Add Index for Performance
```javascript
// Connect to MongoDB
mongo

// Select database
use mern-billing

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.products.createIndex({ name: 1 })
db.products.createIndex({ stock: 1 })
db.sales.createIndex({ saleDate: 1 })
db.sales.createIndex({ createdBy: 1 })

// Verify indexes
db.users.getIndexes()
db.products.getIndexes()
db.sales.getIndexes()
```

---

## Backup & Restore

### Backup MongoDB
```bash
# Backup entire database
mongodump --db mern-billing --out ./backup

# Backup specific collection
mongodump --db mern-billing --collection users --out ./backup
```

### Restore from Backup
```bash
# Restore entire database
mongorestore --db mern-billing ./backup/mern-billing

# Restore specific collection
mongorestore --db mern-billing --collection users ./backup/mern-billing/users.bson
```

---

## Storage Estimate

### Approximate Document Sizes
- **User**: ~200 bytes
- **Product**: ~300 bytes
- **Sale** (with 5 products): ~1.5 KB

### Example Storage for 1 Year
- 1000 users: ~200 KB
- 10000 products: ~3 MB
- 100000 sales: ~150 MB
- **Total**: ~153 MB (plus indexes: ~10%)
