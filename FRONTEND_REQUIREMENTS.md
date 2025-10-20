# Frontend Requirements - Flashcard Learning App

## Backend API Documentation
- **Base URL**: http://localhost:3000/api
- **Swagger docs**: http://localhost:3000/api/docs

## Authentication APIs
- `POST /api/auth/register` - Đăng ký (email, password, username)
- `POST /api/auth/login` - Đăng nhập → { access_token }

## Decks APIs (Protected)
- `POST /api/decks` - Tạo deck mới (name, description)
- `GET /api/decks` - Lấy danh sách decks của user
- `GET /api/decks/:id` - Lấy chi tiết deck
- `PATCH /api/decks/:id` - Cập nhật deck
- `DELETE /api/decks/:id` - Xóa deck

## Cards APIs (Protected)
- `POST /api/decks/:deckId/cards` - Tạo card (front, back)
- `GET /api/decks/:deckId/cards` - Lấy danh sách cards
- `GET /api/decks/:deckId/cards/:id` - Lấy chi tiết card
- `PATCH /api/decks/:deckId/cards/:id` - Cập nhật card
- `DELETE /api/decks/:deckId/cards/:id` - Xóa card

---

## Tech Stack Requirements

### Core
- ⚛️ React 18+ với Vite
- 📘 TypeScript
- 🚦 React Router v6
- 🌐 Axios với JWT interceptors
- 🎨 TailwindCSS hoặc Material-UI

### Recommended
- 📋 React Hook Form + Zod validation
- 🔄 TanStack Query (React Query) cho data fetching
- 🍞 React Hot Toast cho notifications
- 🎭 Framer Motion cho animations

---

## Pages Structure

```
/login              → Login page
/register           → Register page
/decks              → Decks list (homepage sau login)
/decks/:deckId      → Deck detail với cards list
/decks/:deckId/practice → Practice flashcards
```

---

## Features Checklist

### ✅ Authentication
- [ ] Login form với email/password
- [ ] Register form với username/email/password
- [ ] JWT token lưu trong localStorage
- [ ] Protected routes (redirect nếu chưa login)
- [ ] Logout functionality
- [ ] Auto-refresh khi token còn hạn

### ✅ Decks Management
- [ ] Grid/List view các decks
- [ ] Create new deck (modal/form)
- [ ] Edit deck (name, description)
- [ ] Delete deck với confirm dialog
- [ ] Search/Filter decks
- [ ] Click deck → navigate to detail page

### ✅ Cards Management
- [ ] List cards trong deck
- [ ] Add new card (front/back text)
- [ ] Edit card
- [ ] Delete card với confirm
- [ ] Preview front/back

### ✅ Practice Mode
- [ ] Flashcard với flip animation
- [ ] Next/Previous navigation
- [ ] Progress indicator (5/20)
- [ ] Shuffle cards option
- [ ] Keyboard shortcuts (Space = flip, Arrow keys = navigate)

### ✅ UI/UX
- [ ] Responsive design (mobile-first)
- [ ] Loading states (spinners)
- [ ] Error handling với toast notifications
- [ ] Form validation với error messages
- [ ] Empty states (no decks/cards)
- [ ] Dark mode (optional)

---

## Folder Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── decks/
│   │   ├── DeckCard.tsx
│   │   ├── DeckForm.tsx
│   │   └── DeckList.tsx
│   ├── cards/
│   │   ├── CardItem.tsx
│   │   ├── CardForm.tsx
│   │   └── Flashcard.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Layout.tsx
│   │   └── ProtectedRoute.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── Toast.tsx
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DecksPage.tsx
│   ├── DeckDetailPage.tsx
│   └── PracticePage.tsx
├── services/
│   ├── api.ts          # Axios instance
│   ├── authService.ts  # Auth APIs
│   ├── deckService.ts  # Deck APIs
│   └── cardService.ts  # Card APIs
├── hooks/
│   ├── useAuth.ts
│   ├── useDecks.ts
│   └── useCards.ts
├── context/
│   └── AuthContext.tsx
├── types/
│   └── index.ts        # TypeScript interfaces
├── utils/
│   ├── storage.ts      # localStorage helpers
│   └── constants.ts
├── App.tsx
├── main.tsx
└── router.tsx
```

---

## Code Examples

### 1. Axios Instance with JWT Interceptor

```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Thêm token vào header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 2. Auth Service

```typescript
// src/services/authService.ts
import api from './api';

export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('access_token', data.access_token);
    return data;
  },

  async register(username: string, email: string, password: string) {
    const { data } = await api.post('/auth/register', { username, email, password });
    return data;
  },

  logout() {
    localStorage.removeItem('access_token');
  },

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  },
};
```

### 3. Protected Route Component

```typescript
// src/components/layout/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom';
import { authService } from '../../services/authService';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};
```

### 4. TypeScript Types

```typescript
// src/types/index.ts
export interface User {
  id: string;
  email: string;
  username: string;
}

export interface Deck {
  id: string;
  name: string;
  description?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Card {
  id: string;
  front: string;
  back: string;
  deckId: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}
```

---

## Installation Commands

```bash
# Tạo project React + Vite
npm create vite@latest flashcard-app -- --template react-ts
cd flashcard-app

# Install dependencies
npm install react-router-dom axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Optional but recommended
npm install @tanstack/react-query
npm install react-hook-form zod @hookform/resolvers
npm install react-hot-toast
npm install framer-motion
```

---

## Development Workflow

1. **Phase 1**: Setup Vite + TailwindCSS + React Router
2. **Phase 2**: Implement Authentication (Login/Register/Protected Routes)
3. **Phase 3**: Decks CRUD (List, Create, Edit, Delete)
4. **Phase 4**: Cards CRUD (List, Create, Edit, Delete)
5. **Phase 5**: Practice Mode với Flashcard animations
6. **Phase 6**: Polish UI/UX, add loading states, error handling

---

## Testing Checklist

- [ ] Login với email/password đúng → redirect to /decks
- [ ] Login sai → hiển thị error message
- [ ] Register tài khoản mới → auto login
- [ ] Logout → clear token → redirect to /login
- [ ] Truy cập /decks khi chưa login → redirect to /login
- [ ] CRUD decks: Create, Read, Update, Delete
- [ ] CRUD cards trong deck
- [ ] Practice mode: flip cards, navigate next/prev
- [ ] Token expired → auto logout → redirect to /login

---

## UI Design Inspiration

- **Anki** - Classic flashcard app
- **Quizlet** - Modern card learning platform
- **Duolingo** - Gamification elements

---

## Next Steps After Frontend Setup

1. Connect frontend với backend API
2. Test tất cả API endpoints
3. Deploy backend lên Railway/Render
4. Deploy frontend lên Vercel/Netlify
5. Update CORS settings trên backend cho production URL

---

**Tài liệu này đã sẵn sàng để bắt đầu phát triển frontend!** 🚀
