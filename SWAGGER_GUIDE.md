# English Learning API - Swagger Documentation

## 🚀 Khởi động Server

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

Server sẽ chạy tại: `http://localhost:3000/api`

## 📚 Swagger Documentation

Sau khi khởi động server, truy cập Swagger UI tại:

**http://localhost:3000/api/docs**

## 🔐 Cách sử dụng Swagger với JWT Authentication

### Bước 1: Đăng ký hoặc Đăng nhập

1. Mở Swagger UI tại `http://localhost:3000/api/docs`
2. Tìm section **Authentication**
3. Thử endpoint **POST /api/auth/register** hoặc **POST /api/auth/login**
4. Click "Try it out"
5. Nhập thông tin:
   ```json
   {
     "email": "test@example.com",
     "password": "password123"
   }
   ```
6. Click "Execute"
7. Copy `access_token` từ response

### Bước 2: Authorize với JWT Token

1. Tìm nút **"Authorize"** ở góc trên bên phải (có icon ổ khóa 🔒)
2. Click vào nút "Authorize"
3. Trong popup hiện ra, paste JWT token vào ô "Value" (không cần thêm "Bearer")
4. Click "Authorize"
5. Click "Close"

### Bước 3: Test các API được bảo vệ

Bây giờ bạn có thể test tất cả các endpoints yêu cầu authentication:
- **Decks API**: Tạo, xem, sửa, xóa decks
- **Cards API**: Tạo, xem, sửa, xóa cards trong deck

## 📖 API Endpoints

### Authentication (Không cần JWT)
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập

### Decks (Yêu cầu JWT)
- `POST /api/decks` - Tạo deck mới
- `GET /api/decks` - Lấy tất cả decks
- `GET /api/decks/{id}` - Lấy một deck
- `PATCH /api/decks/{id}` - Cập nhật deck
- `DELETE /api/decks/{id}` - Xóa deck

### Cards (Yêu cầu JWT)
- `POST /api/decks/{deckId}/cards` - Tạo card trong deck
- `GET /api/decks/{deckId}/cards` - Lấy tất cả cards trong deck
- `GET /api/decks/{deckId}/cards/{id}` - Lấy một card
- `PATCH /api/decks/{deckId}/cards/{id}` - Cập nhật card
- `DELETE /api/decks/{deckId}/cards/{id}` - Xóa card

## 🎯 Ví dụ Flow hoàn chỉnh trong Swagger

### 1. Đăng ký User
```
POST /api/auth/register
{
  "email": "john@example.com",
  "password": "mypassword123"
}
```

### 2. Lấy Token và Authorize
- Copy `access_token` từ response
- Click nút "Authorize" và paste token
- Click "Authorize" -> "Close"

### 3. Tạo Deck
```
POST /api/decks
{
  "name": "English Vocabulary",
  "description": "Basic words"
}
```

### 4. Tạo Card trong Deck
```
POST /api/decks/{deckId}/cards
{
  "front": "Hello",
  "back": "Xin chào",
  "example": "Hello, how are you?"
}
```

### 5. Xem tất cả Cards
```
GET /api/decks/{deckId}/cards
```

## 💡 Tips

- Token có hiệu lực 7 ngày
- Mỗi user chỉ có thể xem/sửa/xóa decks và cards của chính họ
- Swagger UI tự động thêm prefix "Bearer" vào token
- Có thể test trực tiếp trên Swagger mà không cần Postman
- Response examples được hiển thị trực tiếp trên Swagger UI

## 🛠️ Tính năng Swagger trong dự án này

✅ JWT Bearer Authentication
✅ API Tags để phân nhóm endpoints
✅ Detailed operation descriptions
✅ Request/Response examples
✅ HTTP status codes documentation
✅ Parameter descriptions
✅ Try it out functionality

## 📝 Lưu ý

- Đảm bảo database đã được migration: `npm run migration:run`
- File `.env` phải có đầy đủ thông tin database
- JWT_SECRET nên được set trong file `.env`

Enjoy coding! 🚀
