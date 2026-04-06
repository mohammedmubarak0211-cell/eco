# 📋 API Documentation

Complete API reference for the Food Management System.

## Base URL
```
http://localhost:5000/api
```

## Response Format

All responses are in JSON format.

### Success Response
```json
{
  "id": "unique-id",
  "itemName": "Apple",
  "category": "Fruits",
  ...
}
```

### Error Response
```json
{
  "message": "Error description"
}
```

---

## Endpoints

### 🥗 Foods

#### Get All Foods
```
GET /foods
```

**Response:**
```json
[
  {
    "id": "uuid",
    "itemName": "Apples",
    "category": "Fruits",
    "quantity": 50,
    "expiryDate": "2026-03-15",
    "location": "Warehouse A",
    "condition": "Good",
    "description": "Fresh apples",
    "dateAdded": "2026-02-26T10:00:00Z",
    "status": "Available"
  },
  ...
]
```

**cURL Example:**
```bash
curl http://localhost:5000/api/foods
```

---

#### Get Single Food
```
GET /foods/:id
```

**Parameters:**
- `id` (string) - Food item ID

**Response:**
```json
{
  "id": "uuid",
  "itemName": "Apples",
  "category": "Fruits",
  "quantity": 50,
  ...
}
```

**cURL Example:**
```bash
curl http://localhost:5000/api/foods/uuid-here
```

---

#### Create Food
```
POST /foods
Content-Type: application/json
```

**Request Body:**
```json
{
  "itemName": "Apples",
  "category": "Fruits",
  "quantity": 50,
  "expiryDate": "2026-03-15",
  "location": "Warehouse A",
  "condition": "Good",
  "description": "Fresh apples"
}
```

**Response:** `201 Created`
```json
{
  "id": "newly-generated-uuid",
  "itemName": "Apples",
  "category": "Fruits",
  ...
}
```

**Required Fields:**
- `itemName` - String
- `category` - String
- `quantity` - Number

**Optional Fields:**
- `expiryDate` - ISO date string
- `location` - String
- `condition` - "Good" | "Fair" | "Poor"
- `description` - String

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/foods \
  -H "Content-Type: application/json" \
  -d '{
    "itemName": "Apples",
    "category": "Fruits",
    "quantity": 50
  }'
```

---

#### Update Food
```
PUT /foods/:id
Content-Type: application/json
```

**Parameters:**
- `id` (string) - Food item ID

**Request Body:**
```json
{
  "itemName": "Apples",
  "category": "Fruits",
  "quantity": 45,
  "expiryDate": "2026-03-15",
  "location": "Warehouse A",
  "condition": "Good",
  "description": "Fresh apples",
  "status": "Available"
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "itemName": "Apples",
  ...
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:5000/api/foods/uuid-here \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 45
  }'
```

---

#### Delete Food
```
DELETE /foods/:id
```

**Parameters:**
- `id` (string) - Food item ID

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "itemName": "Apples",
  ...
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:5000/api/foods/uuid-here
```

---

### 🏷️ Categories

#### Get All Categories
```
GET /categories
```

**Response:**
```json
[
  "Fruits",
  "Vegetables",
  "Dairy",
  "Grains",
  "Protein",
  "Beverages",
  "Prepared Food"
]
```

**cURL Example:**
```bash
curl http://localhost:5000/api/categories
```

---

#### Add Category
```
POST /categories
Content-Type: application/json
```

**Request Body:**
```json
{
  "category": "Frozen Foods"
}
```

**Response:** `201 Created`
```json
{
  "category": "Frozen Foods"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"category": "Frozen Foods"}'
```

---

### 📊 Statistics

#### Get Statistics
```
GET /stats
```

**Response:**
```json
{
  "totalItems": 7,
  "totalQuantity": 192,
  "byCategory": {
    "Fruits": 50,
    "Vegetables": 30,
    "Grains": 20,
    "Protein": 15,
    "Beverages": 25,
    "Dairy": 40,
    "Prepared Food": 12
  },
  "byCondition": {
    "Good": 7,
    "Fair": 0,
    "Poor": 0
  },
  "expiringSoon": 2
}
```

**cURL Example:**
```bash
curl http://localhost:5000/api/stats
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Missing or invalid data |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Error Examples

### 400 Bad Request
```json
{
  "message": "Missing required fields"
}
```

### 404 Not Found
```json
{
  "message": "Food item not found"
}
```

### Duplicate Category
```json
{
  "message": "Category already exists"
}
```

---

## Conditions & Status

### Condition Values
- `Good` - Item in excellent condition
- `Fair` - Item in fair condition
- `Poor` - Item in poor condition

### Status Values
- `Available` - Item available for distribution
- `Claimed` - Item claimed by recipient

---

## Usage Examples

### JavaScript (Fetch API)

**Get all foods:**
```javascript
fetch('http://localhost:5000/api/foods')
  .then(res => res.json())
  .then(data => console.log(data));
```

**Add a food:**
```javascript
fetch('http://localhost:5000/api/foods', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    itemName: 'Apples',
    category: 'Fruits',
    quantity: 50
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

**Update a food:**
```javascript
fetch('http://localhost:5000/api/foods/food-id', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    quantity: 45
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

**Delete a food:**
```javascript
fetch('http://localhost:5000/api/foods/food-id', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Pagination

Currently not implemented. All results are returned.

## Filtering

Use the frontend interface to filter by:
- Item name
- Category
- Condition

---

## Rate Limiting

Not implemented. Recommended for production.

## Authentication

Not implemented. Recommended for production.

---

## Data Validation

### Quantity
- Must be a positive integer
- Minimum: 1

### Item Name
- Must be a non-empty string
- Recommended: 2-100 characters

### Category
- Must be from available categories
- Can create new categories

### Expiry Date
- Must be ISO 8601 format (YYYY-MM-DD)
- Optional
- Should be in future

### Condition
- Must be one of: Good, Fair, Poor

---

## Database Structure

### Foods Collection
```javascript
{
  id: String (UUID),
  itemName: String,
  category: String,
  quantity: Number,
  expiryDate: String (ISO date),
  location: String,
  condition: String,
  description: String,
  dateAdded: String (ISO datetime),
  status: String
}
```

### Categories Array
```javascript
["Fruits", "Vegetables", ...]
```

---

## CORS

Currently enabled for all origins. In production, restrict to specific domains.

---

## Versioning

Current API version: **v1**

---

## Contact & Support

For API issues, check:
1. Server console for errors
2. Browser network tab (F12)
3. API response messages
4. Server logs

---

**API Documentation Version 1.0**
Last Updated: February 26, 2026
