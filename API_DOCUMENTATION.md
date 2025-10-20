# API Documentation

Base URL: `http://localhost:3000/api`

## Authentication APIs

### 1. Đăng ký (Register)

```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

### 2. Đăng nhập (Login)

```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

---

## Decks APIs (Yêu cầu JWT Token)

**Headers cho tất cả requests:**

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### 1. Tạo Deck mới

```
POST /decks
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "English Vocabulary",
  "description": "Basic English words"
}

Response:
{
  "id": "uuid",
  "name": "English Vocabulary",
  "description": "Basic English words",
  "createdAt": "2025-10-20T...",
  "user": {
    "id": "uuid"
  }
}
```

### 2. Lấy tất cả Decks của user

```
GET /decks
Authorization: Bearer YOUR_JWT_TOKEN

Response:
[
  {
    "id": "uuid",
    "name": "English Vocabulary",
    "description": "Basic English words",
    "createdAt": "2025-10-20T...",
    "cards": [...]
  }
]
```

### 3. Lấy một Deck theo ID

```
GET /decks/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response:
{
  "id": "uuid",
  "name": "English Vocabulary",
  "description": "Basic English words",
  "createdAt": "2025-10-20T...",
  "cards": [...]
}
```

### 4. Cập nhật Deck

```
PATCH /decks/:id
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Advanced English",
  "description": "Advanced vocabulary"
}

Response:
{
  "id": "uuid",
  "name": "Advanced English",
  "description": "Advanced vocabulary",
  "createdAt": "2025-10-20T...",
  "cards": [...]
}
```

### 5. Xóa Deck

```
DELETE /decks/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response:
{
  "message": "Deck deleted successfully"
}
```

---

## Cards APIs (Yêu cầu JWT Token)

**URL Pattern:** `/decks/:deckId/cards`

### 1. Tạo Card mới trong Deck

```
POST /decks/:deckId/cards
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "front": "Hello",
  "back": "Xin chào",
  "example": "Hello, how are you?"
}

Response:
{
  "id": "uuid",
  "front": "Hello",
  "back": "Xin chào",
  "example": "Hello, how are you?",
  "updatedAt": "2025-10-20T...",
  "deck": {
    "id": "deck-uuid"
  }
}
```

### 2. Lấy tất cả Cards trong Deck

```
GET /decks/:deckId/cards
Authorization: Bearer YOUR_JWT_TOKEN

Response:
[
  {
    "id": "uuid",
    "front": "Hello",
    "back": "Xin chào",
    "example": "Hello, how are you?",
    "updatedAt": "2025-10-20T..."
  }
]
```

### 3. Lấy một Card theo ID

```
GET /decks/:deckId/cards/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response:
{
  "id": "uuid",
  "front": "Hello",
  "back": "Xin chào",
  "example": "Hello, how are you?",
  "updatedAt": "2025-10-20T..."
}
```

### 4. Cập nhật Card

```
PATCH /decks/:deckId/cards/:id
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "front": "Hi",
  "back": "Chào",
  "example": "Hi there!"
}

Response:
{
  "id": "uuid",
  "front": "Hi",
  "back": "Chào",
  "example": "Hi there!",
  "updatedAt": "2025-10-20T..."
}
```

### 5. Xóa Card

```
DELETE /decks/:deckId/cards/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response:
{
  "message": "Card deleted successfully"
}
```

---

## Ví dụ Test với cURL

### 1. Đăng ký

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### 2. Đăng nhập

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### 3. Tạo Deck (cần token)

```bash
curl -X POST http://localhost:3000/api/decks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"name\":\"My Deck\",\"description\":\"Test deck\"}"
```

### 4. Tạo Card (cần token và deckId)

```bash
curl -X POST http://localhost:3000/api/decks/DECK_ID/cards \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"front\":\"Hello\",\"back\":\"Xin chào\",\"example\":\"Hello world\"}"
```

---

## Lưu ý quan trọng

1. **JWT Token**: Lưu `access_token` sau khi đăng ký/đăng nhập và dùng nó cho các API khác
2. **Token expires**: Token có thời hạn 7 ngày (có thể thay đổi trong auth.module.ts)
3. **Authorization**: Tất cả API decks và cards đều yêu cầu JWT token
4. **Ownership**: User chỉ có thể xem/sửa/xóa decks và cards của chính họ
5. **Nested Routes**: Cards phải được truy cập thông qua deck ID: `/decks/:deckId/cards`
