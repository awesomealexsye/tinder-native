# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```

### 3. Run on Your Device
```bash
# iOS (Mac only)
npm run ios

# Android
npm run android

# Web
npm run web
```

## 📱 First Time Setup

1. **The app will open to a splash screen**
   - Shows Tinder logo with animation
   - Checks for saved login
   - Redirects to login if not authenticated

2. **Create an account or login**
   - Register: Fill in name, email, password, age, gender
   - Or use test account: `test@example.com` / `password123`

3. **Start swiping!**
   - Swipe right (or tap 💚) to like
   - Swipe left (or tap ✕) to dislike
   - Tap left/right on photo to browse
   - Check "Liked" tab to see people you liked

## 🎯 Core Features

### Swipe Cards
- **Swipe Right**: Like a person
- **Swipe Left**: Dislike a person
- **Tap Photo**: Navigate through photos
- **Action Buttons**: Alternative to swiping

### Liked Users
- View all people you've liked
- Grid layout (2 columns)
- Tap to see full profile
- Pull to refresh

### Profile Details
- View all photos
- Read full bio
- See location and distance
- Swipe through photos

## 🔧 Configuration

### API Endpoint
Located in `constants/api.config.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: 'https://57e9495b8c55.ngrok-free.app/api',
  TIMEOUT: 15000,
};
```

To change the backend URL, edit this file.

## 📋 Available Scripts

```bash
# Development
npm start              # Start Expo dev server
npm run android        # Run on Android
npm run ios           # Run on iOS
npm run web           # Run on web browser

# Other
npm run lint          # Run linter
npm run reset-project # Reset project (if needed)
```

## 🎨 Project Structure

```
native-app/
├── app/                    # Screens (Expo Router)
│   ├── index.tsx          # Splash screen
│   ├── (auth)/            # Login/Register
│   └── (tabs)/            # Main app (Cards, Liked)
├── components/            # UI Components
│   ├── atoms/            # Basic (Button, Input, Text)
│   ├── molecules/        # Composite (PhotoIndicator, UserInfo)
│   └── organisms/        # Complex (SwipeCard, Forms, Modal)
├── hooks/                # Custom React hooks
├── services/            # API client
├── state/              # Recoil state
├── types/              # TypeScript types
└── constants/          # Config & colors
```

## 🐛 Troubleshooting

### Node Version Warning
If you see warnings about Node version:
```bash
# Install newer Node version
nvm install 20.19.4
nvm use 20.19.4
```

### Metro Bundler Issues
```bash
# Clear cache
npx expo start --clear
```

### iOS Simulator Not Starting
```bash
# Reset iOS simulator
xcrun simctl erase all
```

### Android Build Issues
```bash
# Clean Android build
cd android && ./gradlew clean
cd .. && npm run android
```

## 📚 Documentation

- **README.md** - Complete documentation
- **IMPLEMENTATION_SUMMARY.md** - Feature checklist
- **api-docs.json** - Backend API documentation
- **MOBILE_APP_REQUIREMENTS (1).md** - Original requirements

## 🎯 Test Accounts

**Option 1: Use existing account**
```
Email: test@example.com
Password: password123
```

**Option 2: Create new account**
- Tap "Sign Up" on login screen
- Fill in required fields:
  - Name
  - Email
  - Password (min 8 characters)
  - Age (18-100)
  - Gender
- Optional: Location, Bio

## ✨ Key Features to Try

1. **Swipe Animation**
   - Smooth card rotation as you swipe
   - LIKE/NOPE stamps appear
   - Card flies off screen
   - Next card scales up

2. **Photo Navigation**
   - Tap left side of card: previous photo
   - Tap right side: next photo
   - Dots show current photo

3. **Liked List**
   - See all people you liked
   - Scroll for more
   - Pull to refresh
   - Tap to see full profile

4. **Profile Modal**
   - Full-screen profile view
   - All photos in carousel
   - Complete bio and details
   - Swipe between photos

5. **Logout**
   - Tap "Logout" in Cards screen
   - Confirmation dialog
   - Returns to login screen

## 🎊 You're Ready!

The app is fully functional with:
- ✅ Smooth animations (60fps)
- ✅ Full API integration
- ✅ Token persistence
- ✅ Error handling
- ✅ Loading states
- ✅ Performance optimized

Enjoy swiping! 🔥

