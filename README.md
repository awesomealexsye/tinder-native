# Tinder-like Dating App

A feature-complete Tinder-style dating application built with React Native, Expo, and TypeScript following senior-level architecture patterns.

## 🎯 Features

### Core Features
- ✅ **Splash Screen** - Animated logo with authentication check
- ✅ **Authentication** - Login and Registration with validation
- ✅ **Swipeable Cards** - Tinder-style card swiping with smooth animations
  - Swipe right to like
  - Swipe left to dislike
  - Tap left/right to navigate photos
  - Action buttons for like/dislike
- ✅ **Liked Users List** - Grid view of people you've liked
- ✅ **Profile Details** - Full profile modal with all photos and information
- ✅ **Logout** - Complete logout flow with confirmation

### Technical Features
- 🏗️ **Atomic Design Pattern** - Organized component hierarchy
- 🔄 **State Management** - Recoil for client state, React Query for server state
- 🎨 **Smooth Animations** - React Native Reanimated 2 with 60fps performance
- 📱 **Responsive Design** - Works on all screen sizes
- 🚀 **Performance Optimized** - Memoization, lazy loading, FlashList
- 🔒 **Type Safe** - Full TypeScript implementation
- 🎯 **SOLID Principles** - Clean, maintainable code architecture

## 🛠️ Tech Stack

- **React Native** 0.81.5
- **Expo** ~54.0.22
- **TypeScript** ~5.9.2
- **React Native Reanimated** ~4.1.1
- **React Native Gesture Handler** ~2.28.0
- **Recoil** - Client state management
- **TanStack React Query** - Server state management
- **Axios** - HTTP client
- **AsyncStorage** - Token persistence
- **FlashList** - High-performance lists
- **date-fns** - Date formatting

## 📦 Installation

### Prerequisites
- Node.js >= 20.19.4 (or 20.19.0 with warnings)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Configure API**:
The API base URL is configured in `constants/api.config.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: 'https://57e9495b8c55.ngrok-free.app/api',
  TIMEOUT: 15000,
};
```

Update this URL if needed to point to your backend server.

3. **Start the development server**:
```bash
npm start
```

4. **Run on your device**:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 🔐 Authentication

### Test Credentials
You can register a new account or use these test credentials:

```
Email: test@example.com
Password: password123
```

Or register with:
- Name
- Email
- Password (min 8 characters)
- Age (18-100)
- Gender (Male/Female/Other)
- Location (optional)
- Bio (optional)

## 🏗️ Project Structure

```
native-app/
├── app/                          # Expo Router screens
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Splash screen
│   ├── (auth)/                  # Authentication screens
│   │   ├── login.tsx
│   │   └── register.tsx
│   └── (tabs)/                  # Main app screens
│       ├── index.tsx            # Cards screen
│       └── liked.tsx            # Liked users screen
├── components/
│   ├── atoms/                   # Basic UI elements
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── CustomText.tsx
│   │   └── Spinner.tsx
│   ├── molecules/               # Composite components
│   │   ├── PhotoIndicator.tsx
│   │   ├── UserInfo.tsx
│   │   ├── ActionButton.tsx
│   │   ├── SwipeOverlay.tsx
│   │   └── FormField.tsx
│   └── organisms/               # Complex components
│       ├── SwipeCard.tsx
│       ├── LoginForm.tsx
│       ├── RegisterForm.tsx
│       └── ProfileDetailModal.tsx
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts
│   ├── useRecommendedUsers.ts
│   ├── useLikeUser.ts
│   ├── useDislikeUser.ts
│   └── useLikedUsers.ts
├── services/
│   └── api.ts                   # API client
├── state/
│   └── atoms/                   # Recoil atoms
│       ├── authAtom.ts
│       └── cardsAtom.ts
├── types/
│   └── api.types.ts             # TypeScript types
├── constants/
│   ├── Colors.ts                # Color palette
│   └── api.config.ts            # API configuration
└── assets/                      # Images and static files
```

## 🎨 Design Patterns Used

### 1. Atomic Design Pattern
Components are organized in a hierarchy:
- **Atoms**: Basic building blocks (Button, Text, Input)
- **Molecules**: Combinations of atoms (PhotoIndicator, UserInfo)
- **Organisms**: Complex components (SwipeCard, LoginForm)

### 2. Container/Presenter Pattern
Separation of business logic from UI rendering for better testability.

### 3. Custom Hooks Pattern
Business logic extracted into reusable hooks (useAuth, useRecommendedUsers).

### 4. Repository Pattern
API calls abstracted through a centralized service layer.

### 5. Observer Pattern
React Query and Recoil automatically update UI when data changes.

## 🎯 Key Features Implementation

### Swipe Gestures
- **Right swipe (Like)**: Rotation, green "LIKE" overlay, flies off screen
- **Left swipe (Dislike)**: Counter-rotation, pink "NOPE" overlay, flies off screen
- **Below threshold**: Spring back animation with bounce
- **Card stack**: 3-4 cards visible with depth effect

### Animations
- Smooth 60fps animations using React Native Reanimated 2
- Card rotation based on swipe distance (-15° to +15°)
- Overlay stamps with opacity and scale interpolation
- Spring physics for natural feel

### State Management
- **Recoil**: Client state (auth, UI state)
- **React Query**: Server state with automatic caching and refetching
- **AsyncStorage**: Token persistence across app restarts

### Performance Optimizations
- React.memo for component memoization
- useCallback for event handler stability
- useMemo for expensive computations
- FlashList for high-performance scrolling
- Query caching to reduce API calls

## 📡 API Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | User login |
| POST | `/auth/logout` | User logout |
| GET | `/auth/me` | Get current user |
| GET | `/people/recommended` | Get recommended users |
| POST | `/people/{id}/like` | Like a user |
| POST | `/people/{id}/dislike` | Dislike a user |
| GET | `/people/liked` | Get liked users |

## 🐛 Known Issues & Fixes

### React Version Fix (IMPORTANT)
The app uses **React 18.2.0** instead of React 19 because Recoil doesn't fully support React 19 yet. This was already fixed during installation using `--legacy-peer-deps`.

If you encounter React-related errors, reinstall dependencies:
```bash
npm install react@18.2.0 react-dom@18.2.0 --legacy-peer-deps
```

### Node Version Warning
- Requires Node >= 20.19.4, current: 20.19.0
- App works fine with 20.19.0, just shows warnings
- To fix: `nvm install 20.19.4 && nvm use 20.19.4`

## 🚀 Deployment

### iOS
1. Build: `expo build:ios`
2. Submit to App Store using Expo EAS

### Android
1. Build: `expo build:android`
2. Submit to Google Play using Expo EAS

## 📝 Code Quality

- ✅ No TypeScript errors
- ✅ No ESLint errors
- ✅ Clean code with proper naming
- ✅ Comprehensive error handling
- ✅ Loading and empty states
- ✅ Responsive design
- ✅ Performance optimized

## 🎓 Learning Resources

This app demonstrates:
- Senior-level React Native architecture
- SOLID principles in practice
- Design patterns in React
- State management best practices
- Animation techniques
- Performance optimization
- TypeScript advanced types

## 📄 License

This project is part of a coding assignment.

## 🤝 Contributing

This is a complete implementation. All features are working as specified in the requirements.

## 📞 Support

For issues or questions, refer to:
- API Documentation: `api-docs.json`
- Requirements Document: `MOBILE_APP_REQUIREMENTS (1).md`
