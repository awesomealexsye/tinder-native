# Frontend Requirements - Tinder-like Dating App (React Native)

## 📋 Project Overview

This document outlines the **mobile frontend requirements** for a Tinder-like dating application using React Native with Expo. The app will consume the Laravel backend API and implement **ONLY** the features specified in the original requirements.

**Backend API Base URL**: `https://57e9495b8c55.ngrok-free.app/api`

### 🎯 Senior Developer Expectations

As a **6+ years experienced senior developer**, you are expected to demonstrate:

**Architecture & Design Patterns**:
- ✅ **Atomic Design Pattern** - Component hierarchy (Atoms → Molecules → Organisms → Templates)
- ✅ **Container/Presenter Pattern** - Separation of logic and UI
- ✅ **Custom Hooks Pattern** - Reusable business logic extraction
- ✅ **Repository Pattern** - Data access abstraction
- ✅ **Factory Pattern** - Component creation and configuration
- ✅ **Observer Pattern** - Event-driven state updates
- ✅ **Strategy Pattern** - Different swipe animation strategies

**OOP Concepts & Principles**:
- ✅ **SOLID Principles** implementation in React/TypeScript
- ✅ **Encapsulation** - Private methods, public interfaces
- ✅ **Abstraction** - Generic interfaces for reusable components
- ✅ **Composition over Inheritance** - React component composition
- ✅ **Dependency Injection** - Props, context, and hooks
- ✅ **Single Responsibility** - Each component/hook has one purpose
- ✅ **Open/Closed Principle** - Extensible without modification

**Code Quality Standards**:
- ✅ **TypeScript** with strict mode - Full type safety
- ✅ **Clean Code** - Self-documenting, readable, maintainable
- ✅ **DRY Principle** - No code duplication
- ✅ **KISS Principle** - Keep it simple and straightforward
- ✅ **YAGNI Principle** - Implement only what's needed
- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Performance Optimization** - Memoization, lazy loading

---

## 🎯 Scope - Features to Implement

### ✅ Required Features (As Per Original Requirements)

1. **Splash Screen** - Initial loading screen
2. **Show Opponent Card** - Tinder-style swipe cards
   - Like (swipe right)
   - Nope (swipe left)
3. **Liked Opponent List** - Display people you liked (no swipe actions)

### ❌ Features NOT Required (Marked with X)

The following features are **explicitly excluded** from implementation:
- ❌ Super Like button
- ❌ Rewind/Undo button  
- ❌ Boost feature
- ❌ Additional navigation tabs (messages, profile editing, settings)
- ❌ Chat/messaging functionality
- ❌ Match notifications
- ❌ Profile editing

**Note**: Authentication (Login/Register) is required to access the API but is not explicitly mentioned in the original requirements. We will implement basic authentication.

---

## 🛠️ Technology Stack

### Your Current Setup (Already Configured)
```json
{
  "expo": "~54.0.22",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo-router": "~6.0.14",
  "react-native-gesture-handler": "~2.28.0",
  "react-native-reanimated": "~4.1.1",
  "@react-navigation/native": "^7.1.8",
  "typescript": "~5.9.2"
}
```

### Required Additional Dependencies

Install these packages for the assignment:

```bash
# State Management (Required by specs)
npm install recoil
npm install @tanstack/react-query

# API Client
npm install axios

# Image Handling & Performance
npm install @shopify/flash-list

# Storage for auth token
npm install @react-native-async-storage/async-storage

# Utilities
npm install date-fns
```

### Recommended Stack (As Per Requirements)
- ✅ **Atomic Design** - Component organization pattern
- ✅ **React Query** (@tanstack/react-query) - Server state management
- ✅ **Recoil** - Client state management

---

## 📱 Backend API Integration

### API Base Configuration

**Base URL**: `https://a9fd245c1269.ngrok-free.app/api`

**Available Endpoints** (From API Documentation):

| Method | Endpoint | Auth Required | Purpose |
|--------|----------|---------------|---------|
| POST | `/auth/register` | No | Register new user |
| POST | `/auth/login` | No | Login user |
| POST | `/auth/logout` | Yes | Logout user |
| GET | `/auth/me` | Yes | Get current user profile |
| GET | `/people/recommended` | Yes | Get recommended people (paginated) |
| POST | `/people/{id}/like` | Yes | Like a person |
| POST | `/people/{id}/dislike` | Yes | Dislike a person |
| GET | `/people/liked` | Yes | Get people you liked (paginated) |

**Authentication**: All protected endpoints require `Authorization: Bearer {token}` header.

---

## 🎨 Required Screens & Features

### 1. Splash Screen ✅

**File**: `app/index.tsx`

**Purpose**: Initial loading screen shown when app starts (Tinder-style)

**Design Specifications**:
- **Background**: White or gradient (#FF6B6B → #FF8E53 Tinder gradient)
- **Logo**: Display Tinder flame logo
  - **Image Path**: `assets/tinder-logo.png`
  - Size: 120x120 pixels
  - Centered on screen
  - Fade-in animation (0.5s duration)
- **App Name** (optional): "Tinder" text below logo
  - Font: Bold, 32px
  - Color: #FF6B6B or white (depending on background)
- **Loading Indicator**: Small activity spinner below logo
  - Color: #FF6B6B
  - Size: Small (20px)

**Requirements**:
- Display for **2-3 seconds minimum**
- Check for stored auth token during display
- Fade out animation when navigating (0.3s duration)
- Auto-navigate based on auth status:
  - If token exists → Navigate to Main Cards screen
  - If no token → Navigate to Login screen

**Implementation**:
```typescript
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { router } from 'expo-router';

// Keep splash screen visible while checking auth
SplashScreen.preventAutoHideAsync();

export default function Index() {
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        
        // Wait minimum 2 seconds for branding
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Hide splash screen
        await SplashScreen.hideAsync();
        
        // Navigate based on auth
        if (token) {
          router.replace('/(tabs)'); // Go to main cards
        } else {
          router.replace('/(auth)/login'); // Go to login
        }
      } catch (error) {
        console.error('Splash error:', error);
        await SplashScreen.hideAsync();
        router.replace('/(auth)/login');
      }
    };

    checkAuth();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, fadeInStyle]}>
        <Image
          source={require('../../assets/tinder-logo.png')}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.appName}>Tinder</Text>
        <ActivityIndicator size="small" color="#FF6B6B" style={styles.loader} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    // OR use gradient background
    // background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
    letterSpacing: 2,
    marginTop: 10,
  },
  loader: {
    marginTop: 30,
  },
});
```

**Animation**:
```typescript
// Fade in animation
const fadeAnim = useSharedValue(0);

useEffect(() => {
  fadeAnim.value = withTiming(1, { duration: 500 });
}, []);

const fadeInStyle = useAnimatedStyle(() => ({
  opacity: fadeAnim.value,
}));
```

**Assets Required**:
- Place Tinder logo image at: `assets/tinder-logo.png`
- Recommended size: 512x512px (for high-res displays)
- Format: PNG with transparent background
- Actual display size: 120x120px (scales automatically)

---

### 2. Authentication Screens (Required for API Access)

#### 2.1 Login Screen

**File**: `app/(auth)/login.tsx`

**Purpose**: Allow users to login to access the app

**UI Elements**:
- Email input field
- Password input field
- Login button
- "Create account" link (navigate to Register)
- Error message display
- Loading state during API call

**API Endpoint**:
```typescript
POST /auth/login
Request:
{
  "email": "test@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "age": 28,
      "gender": "male"
    },
    "token": "1|abc123..."
  }
}
```

**On Success**:
1. Store token in AsyncStorage
2. Store user data in Recoil atom
3. Navigate to Main Cards screen

---

#### 2.2 Register Screen

**File**: `app/(auth)/register.tsx`

**Purpose**: Allow new users to create an account

**UI Elements** (Based on API fields):
- Name input (required)
- Email input (required)
- Password input (required, min 8 characters)
- Confirm Password input (required, must match)
- Age input (required, number, 18-100)
- Gender selector (required, radio buttons: Male/Female/Other)
- Location input (optional)
- Bio textarea (optional)
- Register button
- "Already have account? Login" link

**API Endpoint**:
```typescript
POST /auth/register
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "age": 28,
  "gender": "male",
  "location": "Seoul",
  "bio": "Love coffee and travel"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "1|abc123..."
  }
}
```

**Validation**:
- Email must be valid format
- Password minimum 8 characters
- Password confirmation must match
- Age must be 18-100
- Gender must be selected

**On Success**:
1. Store token in AsyncStorage
2. Store user data in Recoil atom
3. Navigate to Main Cards screen

---

### 3. Main Cards Screen (Swipe Interface) ⭐ **CORE FEATURE**

**File**: `app/(tabs)/index.tsx`

**Purpose**: Display Tinder-style swipeable cards of recommended people

#### 3.1 UI Layout

**Card Design**:
```
┌─────────────────────────────┐
│                             │
│        [User Photo]         │  ← Full screen image
│                             │     (tap left/right to change photo)
│                             │
│                             │
│  ●○○○                       │  ← Photo indicators (dots)
│                             │
│  Name, Age                  │  ← Overlay at bottom
│  📍 Distance                │
│  Bio text...                │
└─────────────────────────────┘
```

**Bottom Action Buttons**:
```
        [NOPE]         [LIKE]
          ✕              💚
        (Pink)         (Green)
```

**Note**: Only these 2 buttons. No other buttons (marked with X in requirements).

---

#### 3.2 Gestures & Interactions

**Required Gestures**:
- ✅ **Swipe Right** → Like the person (call `/people/{id}/like`)
- ✅ **Swipe Left** → Dislike the person (call `/people/{id}/dislike`)
- ✅ **Tap Left Side** → Previous photo
- ✅ **Tap Right Side** → Next photo
- ✅ **Tap LIKE Button** → Same as swipe right
- ✅ **Tap NOPE Button** → Same as swipe left

**Swipe Thresholds**:
- Minimum swipe distance: 120px from center
- Right swipe threshold: +120px (triggers like)
- Left swipe threshold: -120px (triggers dislike)
- Below threshold: Card springs back to center

**Animations** (Exact Tinder-style behavior):

1. **Card Following Finger**:
   - Card position updates in real-time with pan gesture
   - Translation X follows finger horizontally
   - Translation Y follows finger vertically (subtle)
   - Smooth 60fps animation using React Native Reanimated

2. **Card Rotation**:
   - Rotates based on horizontal pan distance
   - Right swipe: Rotate clockwise (+15° max)
   - Left swipe: Rotate counter-clockwise (-15° max)
   - Formula: `rotation = (translateX / screenWidth) * 15`
   - Rotation increases smoothly as swipe progresses

3. **LIKE Stamp Overlay** (Green):
   - Appears when swiping right (translateX > 40px)
   - Position: Upper left corner of card
   - Text: "LIKE" in bold, uppercase
   - Color: Bright green (#5FD068)
   - Border: 3px solid green
   - Rotation: -20° (tilted left)
   - Opacity: Increases from 0 to 1 as swipe progresses
   - Opacity formula: `opacity = Math.min(1, translateX / 120)`
   - Scale: Starts at 0.8, grows to 1.2 with swipe
   - Scale formula: `scale = 0.8 + (translateX / 120) * 0.4`

4. **NOPE Stamp Overlay** (Pink):
   - Appears when swiping left (translateX < -40px)
   - Position: Upper right corner of card
   - Text: "NOPE" in bold, uppercase
   - Color: Bright pink/red (#FF5864)
   - Border: 3px solid pink
   - Rotation: +20° (tilted right)
   - Opacity: Increases from 0 to 1 as swipe progresses
   - Opacity formula: `opacity = Math.min(1, Math.abs(translateX) / 120)`
   - Scale: Starts at 0.8, grows to 1.2 with swipe
   - Scale formula: `scale = 0.8 + (Math.abs(translateX) / 120) * 0.4`

5. **Card Flies Off Screen**:
   - Triggers when swipe distance exceeds threshold (120px)
   - Animation duration: 300ms
   - Easing: `Easing.out(Easing.cubic)`
   - Direction: Continues in swipe direction
   - Final X position: ±(screenWidth + 100)
   - Final Y position: Current Y + 50 (slight downward)
   - Rotation continues to increase: ±30°
   - Opacity fades to 0
   - Uses `withTiming()` from Reanimated

6. **Next Card Appears**:
   - Card underneath becomes visible
   - Scale animation: 0.95 → 1.0 (grows slightly)
   - Opacity animation: 0.8 → 1.0 (fades in)
   - Duration: 200ms
   - Easing: `Easing.out(Easing.ease)`
   - Delay: Starts immediately after swipe completes

7. **Spring Back Animation**:
   - Triggers when released below threshold
   - Card returns to center (0, 0)
   - Rotation returns to 0°
   - Duration: 300ms
   - Uses `withSpring()` configuration:
     ```typescript
     {
       damping: 20,
       stiffness: 90,
       mass: 1
     }
     ```
   - Stamp overlays fade out completely
   - Natural bouncy feel like Tinder

8. **Card Stack Effect**:
   - Show 3 cards stacked underneath
   - Each card slightly scaled down and offset
   - Card 1 (top): scale 1.0, translateY 0
   - Card 2: scale 0.97, translateY 10, opacity 0.9
   - Card 3: scale 0.94, translateY 20, opacity 0.8
   - Card 4: scale 0.91, translateY 30, opacity 0.7
   - As top card swipes, next card moves up

**Implementation with React Native Reanimated 2**:

```typescript
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';

const SwipeCard = ({ user, onLike, onDislike }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  
  const SWIPE_THRESHOLD = 120;
  const screenWidth = Dimensions.get('window').width;
  
  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = translateX.value;
      ctx.startY = translateY.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd: (event) => {
      if (Math.abs(translateX.value) < SWIPE_THRESHOLD) {
        // Spring back to center
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      } else {
        // Swipe off screen
        const direction = translateX.value > 0 ? 1 : -1;
        translateX.value = withTiming(direction * (screenWidth + 100), {
          duration: 300,
        });
        translateY.value = withTiming(translateY.value + 50, {
          duration: 300,
        });
        
        // Trigger callback
        if (direction === 1) {
          runOnJS(onLike)();
        } else {
          runOnJS(onDislike)();
        }
      }
    },
  });
  
  const cardStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-screenWidth / 2, 0, screenWidth / 2],
      [-15, 0, 15]
    );
    
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
      ],
    };
  });
  
  const likeStampStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      'clamp'
    );
    
    const scale = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0.8, 1.2],
      'clamp'
    );
    
    return {
      opacity,
      transform: [{ scale }],
    };
  });
  
  const nopeStampStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      'clamp'
    );
    
    const scale = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1.2, 0.8],
      'clamp'
    );
    
    return {
      opacity,
      transform: [{ scale }],
    };
  });
  
  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.card, cardStyle]}>
        {/* LIKE Stamp */}
        <Animated.View style={[styles.likeStamp, likeStampStyle]}>
          <Text style={styles.stampText}>LIKE</Text>
        </Animated.View>
        
        {/* NOPE Stamp */}
        <Animated.View style={[styles.nopeStamp, nopeStampStyle]}>
          <Text style={styles.stampText}>NOPE</Text>
        </Animated.View>
        
        {/* Card content */}
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  likeStamp: {
    position: 'absolute',
    top: 50,
    left: 30,
    transform: [{ rotate: '-20deg' }],
    borderWidth: 3,
    borderColor: '#5FD068',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    zIndex: 1000,
  },
  nopeStamp: {
    position: 'absolute',
    top: 50,
    right: 30,
    transform: [{ rotate: '20deg' }],
    borderWidth: 3,
    borderColor: '#FF5864',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    zIndex: 1000,
  },
  stampText: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
```

---

#### 3.3 API Integration - Recommended People

**Endpoint**: `GET /people/recommended`

**Query Parameters**:
- `page` (optional, default: 1)
- `per_page` (optional, default: 20, max: 100)
- `gender` (optional, filter: male/female/other)
- `min_age` (optional, default: 18)
- `max_age` (optional, default: 100)

**Request**:
```typescript
GET /people/recommended?page=1&per_page=20
Authorization: Bearer {token}
```

**Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": 123,
      "name": "Esther",
      "age": 30,
      "bio": "Love traveling and coffee",
      "location": "Seoul, South Korea",
      "distance_km": 24,
      "photos": [
        {
          "id": 1,
          "url": "https://storage.example.com/photos/user123_1.jpg",
          "display_order": 1,
          "is_primary": true
        },
        {
          "id": 2,
          "url": "https://storage.example.com/photos/user123_2.jpg",
          "display_order": 2,
          "is_primary": false
        }
      ]
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 20,
    "total": 150,
    "last_page": 8
  }
}
```

**People Data Structure**:
- `id` - User ID
- `name` - User's name
- `age` - User's age
- `bio` - User's bio/description
- `location` - City/location text
- `distance_km` - Distance from current user
- `photos` - Array of photo objects (multiple photos per user)

---

#### 3.4 API Integration - Like Action

**Endpoint**: `POST /people/{id}/like`

**Request**:
```typescript
POST /people/123/like
Authorization: Bearer {token}
Body: {} // Empty body
```

**Response** (200):
```json
{
  "success": true,
  "message": "Successfully liked user",
  "data": {
    "liked_user_id": 123,
    "liked_at": "2025-11-04T12:45:30Z"
  }
}
```

**Error Responses**:
- `400` - Cannot like yourself
- `404` - User not found
- `409` - Already liked this user
- `401` - Unauthenticated

**Implementation**:
1. User swipes right or taps LIKE button
2. Call API endpoint
3. On success: Remove card from stack, show next card
4. On error: Show error message, keep card visible

---

#### 3.5 API Integration - Dislike Action

**Endpoint**: `POST /people/{id}/dislike`

**Request**:
```typescript
POST /people/123/dislike
Authorization: Bearer {token}
Body: {} // Empty body
```

**Response** (200):
```json
{
  "success": true,
  "message": "Successfully disliked user",
  "data": {
    "disliked_user_id": 123,
    "disliked_at": "2025-11-04T12:46:15Z"
  }
}
```

**Error Responses**: Same as like endpoint

**Implementation**:
1. User swipes left or taps NOPE button
2. Call API endpoint
3. On success: Remove card from stack, show next card
4. On error: Show error message, keep card visible

---

#### 3.6 Edge Cases & States

**Loading State**:
- Show loading spinner or skeleton cards while fetching data
- Display "Loading..." text

**Empty State** (No More Cards):
- Display message: "No more people nearby"
- Show "Refresh" button to reload
- Or automatic pagination to load next page

**Error State**:
- Display error message if API fails
- Show "Retry" button
- Example: "Unable to load profiles. Please try again."

**Photo Loading**:
- Show placeholder while image loads
- Handle missing/broken images gracefully

---

### 4. Liked Opponents List Screen ✅

**File**: `app/(tabs)/liked.tsx`

**Purpose**: Display a list of people the current user has liked

**Important**: This is a **READ-ONLY** list. No like/dislike actions on this screen.

#### 4.1 UI Layout

**Navigation**:
- Bottom tab navigation with label "Liked Opponents" or "Liked"
- Icon: Heart or similar

**Screen Layout**:
- Grid layout (2 columns on phone)
- Each card shows:
  - Primary photo (first photo from photos array)
  - Name, Age
  - Location
  - Distance (if available)
  - When you liked them (liked_at timestamp)

**Card Design** (Simplified):
```
┌─────────────┐
│             │
│   [Photo]   │
│             │
│ Name, Age   │
│ 📍Location  │
│ ❤️ Liked 2h │
└─────────────┘
```

**No Action Buttons**: Cards are display-only, no swipe or buttons.

---

#### 4.2 API Integration - Liked People

**Endpoint**: `GET /people/liked`

**Query Parameters**:
- `page` (optional, default: 1)
- `per_page` (optional, default: 20)

**Request**:
```typescript
GET /people/liked?page=1&per_page=20
Authorization: Bearer {token}
```

**Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": 456,
      "name": "John Doe",
      "age": 28,
      "bio": "Software engineer",
      "location": "Busan, South Korea",
      "distance_km": 35,
      "liked_at": "2025-11-03T10:30:00Z",
      "photos": [
        {
          "id": 10,
          "url": "https://storage.example.com/photos/user456_1.jpg",
          "display_order": 1,
          "is_primary": true
        }
      ]
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 20,
    "total": 45,
    "last_page": 3
  }
}
```

#### 4.3 Features

**List Features**:
- ✅ Display grid of liked users
- ✅ Pull to refresh
- ✅ Pagination (load more when scrolling to bottom)
- ✅ Empty state: "You haven't liked anyone yet"
- ✅ Show timestamp: "Liked 2 hours ago" (use date-fns)

**Performance**:
- Use `@shopify/flash-list` for better performance with large lists

---

---

## 🏗️ Senior Developer Architecture - OOP & Design Patterns

This section demonstrates **senior-level thinking** with proper Object-Oriented Programming concepts and design patterns implementation.

### Design Patterns to Implement

#### 1. **Repository Pattern** - Data Access Layer

Centralizes all API calls and provides abstraction over data sources.

```typescript
// src/repositories/UserRepository.ts
export interface IUserRepository {
  getRecommendedUsers(page: number): Promise<PaginatedResponse<User>>;
  likeUser(userId: number): Promise<ApiResponse<LikeData>>;
  dislikeUser(userId: number): Promise<ApiResponse<DislikeData>>;
  getLikedUsers(page: number): Promise<PaginatedResponse<User>>;
}

export class UserRepository implements IUserRepository {
  constructor(private apiClient: ApiClient) {}

  async getRecommendedUsers(page: number): Promise<PaginatedResponse<User>> {
    return this.apiClient.get('/people/recommended', { params: { page, per_page: 20 } });
  }

  async likeUser(userId: number): Promise<ApiResponse<LikeData>> {
    return this.apiClient.post(`/people/${userId}/like`);
  }

  async dislikeUser(userId: number): Promise<ApiResponse<DislikeData>> {
    return this.apiClient.post(`/people/${userId}/dislike`);
  }

  async getLikedUsers(page: number): Promise<PaginatedResponse<User>> {
    return this.apiClient.get('/people/liked', { params: { page, per_page: 20 } });
  }
}

// Usage with Dependency Injection
const apiClient = new ApiClient();
const userRepository = new UserRepository(apiClient);
```

**Benefits**:
- Easy to mock for testing
- Single source of truth for data access
- Can swap implementations (e.g., cache, mock API)
- Follows Dependency Inversion Principle

---

#### 2. **Factory Pattern** - Component Creation

Creates different types of components based on configuration.

```typescript
// src/factories/CardFactory.ts
export enum CardType {
  SWIPEABLE = 'swipeable',
  STATIC = 'static',
  PREVIEW = 'preview',
}

interface CardConfig {
  type: CardType;
  user: User;
  onLike?: () => void;
  onDislike?: () => void;
}

export class CardFactory {
  static createCard(config: CardConfig): React.ReactElement {
    switch (config.type) {
      case CardType.SWIPEABLE:
        return (
          <SwipeableCard
            user={config.user}
            onLike={config.onLike!}
            onDislike={config.onDislike!}
          />
        );
      
      case CardType.STATIC:
        return <StaticCard user={config.user} />;
      
      case CardType.PREVIEW:
        return <PreviewCard user={config.user} />;
      
      default:
        throw new Error(`Unknown card type: ${config.type}`);
    }
  }
}

// Usage
const card = CardFactory.createCard({
  type: CardType.SWIPEABLE,
  user: userData,
  onLike: handleLike,
  onDislike: handleDislike,
});
```

---

#### 3. **Strategy Pattern** - Swipe Behaviors

Different strategies for handling different swipe actions.

```typescript
// src/strategies/SwipeStrategy.ts
export interface ISwipeStrategy {
  execute(userId: number): Promise<void>;
  getAnimation(): AnimationConfig;
}

export class LikeSwipeStrategy implements ISwipeStrategy {
  constructor(private likeUserFn: (id: number) => Promise<void>) {}

  async execute(userId: number): Promise<void> {
    await this.likeUserFn(userId);
  }

  getAnimation(): AnimationConfig {
    return {
      direction: 'right',
      color: '#5FD068',
      stamp: 'LIKE',
      rotation: -20,
    };
  }
}

export class DislikeSwipeStrategy implements ISwipeStrategy {
  constructor(private dislikeUserFn: (id: number) => Promise<void>) {}

  async execute(userId: number): Promise<void> {
    await this.dislikeUserFn(userId);
  }

  getAnimation(): AnimationConfig {
    return {
      direction: 'left',
      color: '#FF5864',
      stamp: 'NOPE',
      rotation: 20,
    };
  }
}

// Context
export class SwipeContext {
  private strategy: ISwipeStrategy;

  setStrategy(strategy: ISwipeStrategy) {
    this.strategy = strategy;
  }

  async executeSwipe(userId: number) {
    return this.strategy.execute(userId);
  }

  getAnimation() {
    return this.strategy.getAnimation();
  }
}
```

---

#### 4. **Observer Pattern** - Event-Driven Updates

React Query and Recoil act as observers, automatically updating UI when data changes.

```typescript
// Events automatically trigger updates
const { mutate: likeUser } = useMutation({
  mutationFn: (userId: number) => api.likeUser(userId),
  onSuccess: (data, userId) => {
    // Notify all observers
    queryClient.invalidateQueries(['recommended']); // Updates card list
    queryClient.invalidateQueries(['liked']); // Updates liked list
    
    // Update Recoil state (another observer)
    setLikedUsers(prev => [...prev, userId]);
  },
});
```

---

#### 5. **Container/Presenter Pattern** (Smart/Dumb Components)

Separates business logic from presentation.

```typescript
// CONTAINER (Smart Component) - Business Logic
// src/screens/CardsScreenContainer.tsx
export const CardsScreenContainer = () => {
  const { data, isLoading, error } = useRecommendedUsers();
  const { mutate: likeUser } = useLikeUser();
  const { mutate: dislikeUser } = useDislikeUser();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleLike = useCallback((userId: number) => {
    likeUser(userId, {
      onSuccess: () => setCurrentIndex(prev => prev + 1),
    });
  }, [likeUser]);

  const handleDislike = useCallback((userId: number) => {
    dislikeUser(userId, {
      onSuccess: () => setCurrentIndex(prev => prev + 1),
    });
  }, [dislikeUser]);

  return (
    <CardsScreenPresenter
      users={data?.data ?? []}
      currentIndex={currentIndex}
      isLoading={isLoading}
      error={error}
      onLike={handleLike}
      onDislike={handleDislike}
    />
  );
};

// PRESENTER (Dumb Component) - Pure UI
// src/screens/CardsScreenPresenter.tsx
interface CardsScreenPresenterProps {
  users: User[];
  currentIndex: number;
  isLoading: boolean;
  error: Error | null;
  onLike: (userId: number) => void;
  onDislike: (userId: number) => void;
}

export const CardsScreenPresenter: React.FC<CardsScreenPresenterProps> = React.memo(({
  users,
  currentIndex,
  isLoading,
  error,
  onLike,
  onDislike,
}) => {
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;
  if (users.length === 0) return <EmptyState />;

  const currentUser = users[currentIndex];

  return (
    <View style={styles.container}>
      <CardStack users={users} currentIndex={currentIndex} />
      <SwipeableCard
        user={currentUser}
        onLike={() => onLike(currentUser.id)}
        onDislike={() => onDislike(currentUser.id)}
      />
      <CardActions
        onLike={() => onLike(currentUser.id)}
        onDislike={() => onDislike(currentUser.id)}
      />
    </View>
  );
});
```

---

### SOLID Principles Implementation

#### 1. **Single Responsibility Principle (SRP)**

Each component/hook has ONE responsibility:

```typescript
// ✅ GOOD - Each hook has single responsibility

// Hook 1: Only fetches data
const useUserData = (userId: number) => {
  return useQuery(['user', userId], () => api.getUser(userId));
};

// Hook 2: Only handles authentication
const useAuth = () => {
  return { login, logout, isAuthenticated };
};

// Hook 3: Only handles swipe gestures
const useSwipeGesture = (config) => {
  // Gesture logic only
};

// Component: Only renders UI
const UserProfile = ({ userId }) => {
  const { data: user } = useUserData(userId);
  return <View>{user.name}</View>;
};
```

---

#### 2. **Open/Closed Principle (OCP)**

Open for extension, closed for modification:

```typescript
// Base card component - CLOSED for modification
interface CardProps {
  user: User;
  renderActions?: () => React.ReactNode;
  renderOverlay?: () => React.ReactNode;
  renderHeader?: () => React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  user,
  renderActions,
  renderOverlay,
  renderHeader,
}) => {
  return (
    <View style={styles.card}>
      {renderHeader?.()}
      <Image source={{ uri: user.photos[0].url }} />
      <UserInfo user={user} />
      {renderOverlay?.()}
      {renderActions?.()}
    </View>
  );
};

// Extended versions - OPEN for extension
const SwipeableCard = ({ user, onLike, onDislike }) => (
  <Card
    user={user}
    renderActions={() => <CardActions onLike={onLike} onDislike={onDislike} />}
    renderOverlay={() => <SwipeOverlay />}
  />
);

const StaticCard = ({ user }) => (
  <Card user={user} />
);

const PreviewCard = ({ user }) => (
  <Card
    user={user}
    renderHeader={() => <PreviewBadge />}
  />
);
```

---

#### 3. **Liskov Substitution Principle (LSP)**

Subtypes can replace base types without breaking functionality:

```typescript
// Base interface
interface ICardRenderer {
  render(user: User): React.ReactElement;
}

// Implementation 1
class SwipeableCardRenderer implements ICardRenderer {
  render(user: User): React.ReactElement {
    return <SwipeableCard user={user} />;
  }
}

// Implementation 2
class StaticCardRenderer implements ICardRenderer {
  render(user: User): React.ReactElement {
    return <StaticCard user={user} />;
  }
}

// Both can be used interchangeably
const renderCard = (renderer: ICardRenderer, user: User) => {
  return renderer.render(user); // Works with any implementation
};
```

---

#### 4. **Interface Segregation Principle (ISP)**

Many small interfaces > one large interface:

```typescript
// ❌ BAD - Fat interface
interface IUserActions {
  like(): void;
  dislike(): void;
  superLike(): void; // Not needed
  boost(): void; // Not needed
  report(): void; // Not needed
}

// ✅ GOOD - Segregated interfaces
interface ISwipeActions {
  like(): void;
  dislike(): void;
}

interface IReportActions {
  report(): void;
  block(): void;
}

// Components only implement what they need
const SwipeCard: React.FC<{ actions: ISwipeActions }> = ({ actions }) => {
  // Only has access to like/dislike
  return (
    <View>
      <Button onPress={actions.like}>Like</Button>
      <Button onPress={actions.dislike}>Dislike</Button>
    </View>
  );
};
```

---

#### 5. **Dependency Inversion Principle (DIP)**

Depend on abstractions, not concrete implementations:

```typescript
// ❌ BAD - Depends on concrete class
const UserList = () => {
  const apiClient = new ApiClient(); // Concrete dependency
  const [users, setUsers] = useState([]);

  useEffect(() => {
    apiClient.getUsers().then(setUsers);
  }, []);
};

// ✅ GOOD - Depends on abstraction
interface IUserService {
  getUsers(): Promise<User[]>;
}

interface UserListProps {
  userService: IUserService; // Abstraction
}

const UserList: React.FC<UserListProps> = ({ userService }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getUsers().then(setUsers);
  }, [userService]);

  return <View>...</View>;
};

// Can inject different implementations
const apiService: IUserService = {
  getUsers: () => api.get('/users'),
};

const mockService: IUserService = {
  getUsers: () => Promise.resolve(mockUsers),
};

// Usage
<UserList userService={apiService} />
<UserList userService={mockService} /> // For testing
```

---

### OOP Concepts in React

#### **Encapsulation**

Hide internal implementation, expose only public interface:

```typescript
// Encapsulated hook - Internal state is private
export const useCardState = () => {
  // Private state (not exposed)
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [history, setHistory] = useState<number[]>([]);

  // Private helper (not exposed)
  const updateHistory = (index: number) => {
    setHistory(prev => [...prev, index]);
  };

  // Public interface only
  return {
    // Read-only access
    currentIndex,
    isAnimating,
    
    // Public methods
    nextCard: () => {
      if (!isAnimating) {
        setIsAnimating(true);
        const nextIndex = currentIndex + 1;
        setCurrentIndex(nextIndex);
        updateHistory(nextIndex);
        setTimeout(() => setIsAnimating(false), 300);
      }
    },
    
    canGoNext: () => !isAnimating,
  };
};
```

---

#### **Abstraction**

Hide complex implementation details:

```typescript
// Abstract animation interface
interface IAnimationService {
  animateSwipe(direction: 'left' | 'right'): void;
  animateSpringBack(): void;
  animateCardIn(): void;
}

// Concrete implementation (details hidden)
class ReanimatedAnimationService implements IAnimationService {
  private translateX = useSharedValue(0);
  private translateY = useSharedValue(0);

  animateSwipe(direction: 'left' | 'right'): void {
    // Complex Reanimated code hidden
    const targetX = direction === 'left' ? -400 : 400;
    this.translateX.value = withTiming(targetX, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });
  }

  animateSpringBack(): void {
    // Complex spring animation hidden
    this.translateX.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
  }

  animateCardIn(): void {
    // Complex card entry animation hidden
  }
}

// Usage - consumers don't need to know implementation
const useAnimation = (): IAnimationService => {
  return new ReanimatedAnimationService();
};

const Card = () => {
  const animation = useAnimation();
  
  // Simple API, complex implementation hidden
  animation.animateSwipe('right');
};
```

---

#### **Composition over Inheritance**

Prefer composition to build complex components:

```typescript
// ✅ GOOD - Composition
const EnhancedCard = ({ user }) => (
  <WithAnimation>
    <WithGestures>
      <WithErrorBoundary>
        <Card user={user} />
      </WithErrorBoundary>
    </WithGestures>
  </WithAnimation>
);

// Higher-Order Component (HOC) pattern
const withLoading = <P extends object>(
  Component: React.ComponentType<P>
) => {
  return (props: P & { isLoading: boolean }) => {
    if (props.isLoading) {
      return <LoadingSpinner />;
    }
    return <Component {...props} />;
  };
};

const EnhancedComponent = withLoading(MyComponent);

// Custom Hook composition
const useEnhancedCard = (userId: number) => {
  const { data, isLoading } = useUserData(userId);
  const { like, dislike } = useSwipeActions();
  const animation = useCardAnimation();
  const gesture = useSwipeGesture({
    onSwipeLeft: () => dislike(userId),
    onSwipeRight: () => like(userId),
  });

  return {
    data,
    isLoading,
    animation,
    gesture,
  };
};
```

---

### Custom Hooks Pattern (Business Logic Extraction)

Extract and reuse business logic:

```typescript
// hooks/useSwipeGesture.ts
interface SwipeConfig {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
}

export const useSwipeGesture = ({
  onSwipeLeft,
  onSwipeRight,
  threshold = 120,
}: SwipeConfig) => {
  const translateX = useSharedValue(0);

  const gestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      translateX.value = event.translationX;
    },
    onEnd: () => {
      if (translateX.value > threshold) {
        runOnJS(onSwipeRight)();
      } else if (translateX.value < -threshold) {
        runOnJS(onSwipeLeft)();
      } else {
        translateX.value = withSpring(0);
      }
    },
  });

  return { gestureHandler, translateX };
};

// hooks/useAuth.ts
export const useAuth = () => {
  const [user, setUser] = useRecoilState(currentUserAtom);
  const [token, setToken] = useRecoilState(authTokenAtom);

  const login = async (email: string, password: string) => {
    const response = await api.login(email, password);
    await AsyncStorage.setItem('authToken', response.data.token);
    setToken(response.data.token);
    setUser(response.data.user);
  };

  const logout = async () => {
    await api.logout();
    await AsyncStorage.removeItem('authToken');
    setToken(null);
    setUser(null);
  };

  return { user, token, login, logout };
};
```

---

## 🏗️ Architecture - Atomic Design Pattern

### Project Structure

```
native-app/
├── app/                          # Expo Router (screens)
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Splash screen
│   │
│   ├── (auth)/                  # Auth screens group
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   │
│   └── (tabs)/                  # Main app (tab navigation)
│       ├── _layout.tsx          # Tab navigator
│       ├── index.tsx            # Cards screen (main)
│       └── liked.tsx            # Liked list screen
│
├── src/
│   ├── components/              # Atomic Design components
│   │   ├── atoms/               # Basic building blocks
│   │   │   ├── Button.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Avatar.tsx
│   │   │   └── Spinner.tsx
│   │   │
│   │   ├── molecules/           # Combinations of atoms
│   │   │   ├── PhotoIndicator.tsx    # Dots for photos (●○○)
│   │   │   ├── UserInfo.tsx          # Name, age, location
│   │   │   ├── ActionButton.tsx      # Like/Nope button
│   │   │   └── SwipeOverlay.tsx      # LIKE/NOPE stamp
│   │   │
│   │   └── organisms/           # Complex components
│   │       ├── SwipeCard.tsx         # Main swipeable card
│   │       ├── CardStack.tsx         # Stack of cards
│   │       ├── LoginForm.tsx         # Login form
│   │       ├── RegisterForm.tsx      # Register form
│   │       └── LikedUserCard.tsx     # Card for liked list
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useRecommendedUsers.ts    # React Query hook
│   │   ├── useLikeUser.ts            # Mutation hook
│   │   ├── useDislikeUser.ts         # Mutation hook
│   │   └── useSwipeGesture.ts        # Gesture logic
│   │
│   ├── services/                # API client
│   │   └── api.ts
│   │
│   ├── state/                   # Recoil state management
│   │   └── atoms/
│   │       ├── authAtom.ts           # Auth state
│   │       ├── cardsAtom.ts          # Cards state
│   │       └── uiAtom.ts             # UI state
│   │
│   ├── types/                   # TypeScript types
│   │   ├── api.types.ts
│   │   └── user.types.ts
│   │
│   ├── constants/               # App constants
│   │   ├── Colors.ts
│   │   └── api.config.ts
│   │
│   └── utils/                   # Utility functions
│       ├── formatters.ts
│       └── storage.ts
│
└── package.json
```

---

## 🔄 State Management

### 1. Recoil (Client State)

**Purpose**: UI state, current user, temporary data

**Atoms**:

```typescript
// src/state/atoms/authAtom.ts
import { atom } from 'recoil';

export const authTokenAtom = atom<string | null>({
  key: 'authToken',
  default: null,
});

export const currentUserAtom = atom<User | null>({
  key: 'currentUser',
  default: null,
});

// src/state/atoms/cardsAtom.ts
export const currentCardIndexAtom = atom<number>({
  key: 'currentCardIndex',
  default: 0,
});
```

---

### 2. React Query (Server State)

**Purpose**: API data, caching, automatic refetching

**Setup** (`app/_layout.tsx`):
```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecoilRoot } from 'recoil';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    }
  }
});

export default function RootLayout() {
  return (
    <RecoilRoot>
      <QueryClientProvider client={queryClient}>
        <Stack />
      </QueryClientProvider>
    </RecoilRoot>
  );
}
```

**Custom Hooks**:

```typescript
// src/hooks/useRecommendedUsers.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

export const useRecommendedUsers = (page: number = 1) => {
  return useQuery({
    queryKey: ['recommended', page],
    queryFn: () => api.getRecommendedUsers(page),
  });
};

// src/hooks/useLikeUser.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';

export const useLikeUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (userId: number) => api.likeUser(userId),
    onSuccess: () => {
      // Invalidate recommended users to refresh list
      queryClient.invalidateQueries({ queryKey: ['recommended'] });
    }
  });
};

// src/hooks/useDislikeUser.ts
export const useDislikeUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (userId: number) => api.dislikeUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommended'] });
    }
  });
};
```

---

## 🔌 API Client Implementation

**File**: `src/services/api.ts`

```typescript
import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://a9fd245c1269.ngrok-free.app/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: 15000,
    });

    // Request interceptor - Add auth token
    this.client.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - Handle errors
    this.client.interceptors.response.use(
      (response) => response.data,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid - logout
          await AsyncStorage.removeItem('authToken');
          // Navigate to login (use router)
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  async register(data: RegisterData) {
    return this.client.post('/auth/register', data);
  }

  async logout() {
    return this.client.post('/auth/logout');
  }

  async getCurrentUser() {
    return this.client.get('/auth/me');
  }

  // People endpoints
  async getRecommendedUsers(page: number = 1, perPage: number = 20) {
    return this.client.get('/people/recommended', {
      params: { page, per_page: perPage }
    });
  }

  async likeUser(userId: number) {
    return this.client.post(`/people/${userId}/like`);
  }

  async dislikeUser(userId: number) {
    return this.client.post(`/people/${userId}/dislike`);
  }

  async getLikedUsers(page: number = 1, perPage: number = 20) {
    return this.client.get('/people/liked', {
      params: { page, per_page: perPage }
    });
  }
}

export const api = new ApiClient();
```

---

## 🎨 Design System

### Colors

```typescript
// src/constants/Colors.ts
export const Colors = {
  // Action colors
  like: '#5FD068',        // Green for like button
  nope: '#FF5864',        // Pink for nope button
  
  // UI colors
  primary: '#FF6B6B',
  background: '#FFFFFF',
  cardBg: '#F8F8F8',
  border: '#E8E8E8',
  
  // Text
  text: '#2C3E50',
  textSecondary: '#7F8C8D',
  
  // Overlays
  likeOverlay: 'rgba(95, 208, 104, 0.8)',
  nopeOverlay: 'rgba(255, 88, 100, 0.8)',
};
```

### Typography

```typescript
// src/constants/Typography.ts
export const Typography = {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16 },
  caption: { fontSize: 14 },
};
```

---

## 📝 TypeScript Types

```typescript
// src/types/api.types.ts

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  bio?: string;
  location?: string;
}

export interface Photo {
  id: number;
  url: string;
  display_order: number;
  is_primary: boolean;
}

export interface RecommendedUser {
  id: number;
  name: string;
  age: number;
  bio?: string;
  location?: string;
  distance_km?: number;
  photos: Photo[];
}

export interface LikedUser extends RecommendedUser {
  liked_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  location?: string;
  bio?: string;
}
```

---

## 🎯 Implementation Checklist

### Phase 1: Setup & Configuration (Day 1)
- [ ] Install required dependencies (recoil, react-query, axios, etc.)
- [ ] Configure API client with base URL
- [ ] Set up Recoil and React Query providers in `_layout.tsx`
- [ ] Create TypeScript types for API responses
- [ ] Test API connection with login endpoint

### Phase 2: Authentication (Day 1-2)
- [ ] Build Splash screen with token check logic
- [ ] Create Login screen UI
- [ ] Implement login API integration
- [ ] Create Register screen UI
- [ ] Implement register API integration
- [ ] Set up AsyncStorage for token persistence
- [ ] Test auth flow (register → login → token storage)

### Phase 3: Main Cards Screen (Day 2-3)
- [ ] Create basic card component (Atomic Design)
- [ ] Build photo display with indicators (●○○)
- [ ] Implement photo navigation (tap left/right)
- [ ] Set up gesture handler for swipe
- [ ] Create swipe animations (rotate, translate, fade)
- [ ] Add LIKE/NOPE overlay stamps
- [ ] Integrate recommended users API
- [ ] Implement like mutation (swipe right)
- [ ] Implement dislike mutation (swipe left)
- [ ] Add action buttons (LIKE/NOPE)
- [ ] Handle edge cases (loading, empty, errors)
- [ ] Test pagination (load more cards)

### Phase 4: Liked List Screen (Day 3-4)
- [ ] Create liked list screen UI
- [ ] Implement FlashList for performance
- [ ] Integrate liked users API
- [ ] Add pull-to-refresh
- [ ] Implement pagination for liked list
- [ ] Create empty state design
- [ ] Format timestamps ("Liked 2h ago")
- [ ] Test with multiple liked users

### Phase 5: Polish & Testing (Day 4)
- [ ] Add loading skeletons
- [ ] Implement error handling
- [ ] Test all user flows
- [ ] Fix any bugs
- [ ] Optimize animations
- [ ] Test on both iOS and Android (if possible)

---

## 🧪 Comprehensive Testing Scenarios

### Test Environment Setup

**Test Accounts**:
```
Account 1:
Email: test@example.com
Password: password123

Account 2:
Email: user2@example.com
Password: password123

Account 3:
Email: user3@example.com
Password: password123
```

**Testing Devices**:
- Android device/emulator (Android 11+)
- iOS device/simulator (iOS 14+) - if available
- Various screen sizes (phone and tablet)

---

### 1. Authentication Flow Testing

#### Test Case 1.1: User Registration - Happy Path
**Steps**:
1. Open app → Should show splash screen
2. Navigate to Register screen
3. Fill in valid data:
   - Name: "John Doe"
   - Email: "newuser@test.com"
   - Password: "password123"
   - Confirm Password: "password123"
   - Age: 25
   - Gender: Male
   - Location: "Seoul" (optional)
   - Bio: "Test user" (optional)
4. Tap Register button

**Expected Result**:
- ✅ Loading indicator appears
- ✅ API call succeeds (201 response)
- ✅ Token saved in AsyncStorage
- ✅ User navigates to Main Cards screen
- ✅ No errors shown

**Verification**:
- Check AsyncStorage for token
- Verify user data in Recoil state
- Confirm navigation occurred

---

#### Test Case 1.2: User Registration - Validation Errors
**Steps**:
1. Try to register with invalid data:
   - Empty name
   - Invalid email format
   - Password < 8 characters
   - Password mismatch
   - Age < 18 or > 100
   - No gender selected

**Expected Result**:
- ❌ Validation errors display for each field
- ❌ Register button disabled or shows error
- ❌ No API call made
- ❌ User stays on Register screen

**Test Variations**:
- Each validation rule separately
- Multiple validation errors at once
- Edge case ages (17, 18, 100, 101)

---

#### Test Case 1.3: User Login - Happy Path
**Steps**:
1. Navigate to Login screen
2. Enter valid credentials:
   - Email: "test@example.com"
   - Password: "password123"
3. Tap Login button

**Expected Result**:
- ✅ Loading indicator appears
- ✅ API call succeeds (200 response)
- ✅ Token saved in AsyncStorage
- ✅ User data stored in Recoil
- ✅ Navigate to Main Cards screen

---

#### Test Case 1.4: User Login - Invalid Credentials
**Steps**:
1. Enter invalid credentials:
   - Email: "wrong@example.com"
   - Password: "wrongpassword"
2. Tap Login button

**Expected Result**:
- ❌ Error message displays: "Invalid credentials"
- ❌ User stays on Login screen
- ❌ No token saved
- ❌ No navigation occurs

---

#### Test Case 1.5: Token Persistence
**Steps**:
1. Login successfully
2. Close app completely
3. Reopen app

**Expected Result**:
- ✅ Splash screen checks AsyncStorage
- ✅ Token found → Navigate directly to Main Cards
- ✅ No login required
- ✅ User data available

---

#### Test Case 1.6: Logout Flow
**Steps**:
1. From Main Cards screen
2. Trigger logout (if implemented)
3. Verify logout API called
4. Check AsyncStorage cleared

**Expected Result**:
- ✅ Logout API called successfully
- ✅ Token removed from AsyncStorage
- ✅ User data cleared from Recoil
- ✅ Navigate back to Login screen

---

### 2. Main Cards Screen Testing

#### Test Case 2.1: Cards Load Successfully
**Steps**:
1. Login and navigate to Main Cards
2. Observe initial load

**Expected Result**:
- ✅ API call to `/people/recommended?page=1&per_page=20`
- ✅ Loading indicator shows during fetch
- ✅ Cards display after data loads
- ✅ First card visible on top
- ✅ Stack of cards visible underneath
- ✅ User info displays: name, age, location, distance
- ✅ Primary photo shows
- ✅ Photo indicators show (●○○○)
- ✅ Action buttons visible (NOPE, LIKE)

---

#### Test Case 2.2: Multiple Photos Navigation
**Steps**:
1. Card with 4 photos displayed
2. Tap right side of card
3. Verify photo changes to next
4. Tap right again
5. Continue until last photo
6. Tap right on last photo
7. Tap left side
8. Verify goes to previous

**Expected Result**:
- ✅ Photo changes smoothly
- ✅ Photo indicators update (●○○○ → ○●○○)
- ✅ Transition animation smooth
- ✅ Last photo doesn't go forward
- ✅ First photo doesn't go backward
- ✅ All photos display correctly

**Test Edge Cases**:
- Card with 1 photo only
- Card with broken/missing images
- Very fast tapping

---

#### Test Case 2.3: Swipe Right (Like) - Gesture
**Steps**:
1. Card displayed
2. Press on card and drag right
3. Observe during drag
4. Release after crossing threshold (>120px)

**Expected Result During Drag**:
- ✅ Card follows finger horizontally
- ✅ Card rotates clockwise (max +15°)
- ✅ LIKE stamp appears (green)
- ✅ LIKE stamp opacity increases
- ✅ LIKE stamp scales from 0.8 to 1.2
- ✅ LIKE stamp positioned upper left
- ✅ LIKE stamp rotated -20°

**Expected Result After Release**:
- ✅ Card flies off screen to the right
- ✅ Card animation duration: 300ms
- ✅ Card continues rotating
- ✅ Card fades out (opacity → 0)
- ✅ API call made: `POST /people/{id}/like`
- ✅ Next card appears from underneath
- ✅ Next card scales up (0.95 → 1.0)
- ✅ Next card fades in (0.8 → 1.0)
- ✅ Card stack updates

**Verification**:
- Check network tab for API call
- Verify 200 response
- Confirm card removed from stack
- Check React Query cache updated

---

#### Test Case 2.4: Swipe Left (Dislike) - Gesture
**Steps**:
1. Card displayed
2. Press and drag left
3. Release after threshold (<-120px)

**Expected Result During Drag**:
- ✅ Card follows finger
- ✅ Card rotates counter-clockwise (max -15°)
- ✅ NOPE stamp appears (pink)
- ✅ NOPE stamp opacity increases
- ✅ NOPE stamp scales from 0.8 to 1.2
- ✅ NOPE stamp positioned upper right
- ✅ NOPE stamp rotated +20°

**Expected Result After Release**:
- ✅ Card flies off screen to the left
- ✅ Animation completes
- ✅ API call made: `POST /people/{id}/dislike`
- ✅ Next card appears
- ✅ 200 response received

---

#### Test Case 2.5: Swipe Below Threshold - Spring Back
**Steps**:
1. Card displayed
2. Drag right 80px (below 120px threshold)
3. Release

**Expected Result**:
- ✅ Card springs back to center (0, 0)
- ✅ Rotation returns to 0°
- ✅ Spring animation with bounce
- ✅ Animation config: damping 20, stiffness 90
- ✅ LIKE/NOPE stamps fade out completely
- ✅ NO API call made
- ✅ Card stays in stack

**Test Variations**:
- Swipe left below threshold
- Very small swipes (10px)
- Swipe up/down (should not trigger anything)

---

#### Test Case 2.6: Action Button - LIKE
**Steps**:
1. Card displayed
2. Tap green LIKE button

**Expected Result**:
- ✅ Card animates off screen right (same as swipe)
- ✅ LIKE stamp appears briefly
- ✅ API call made: `POST /people/{id}/like`
- ✅ Next card appears
- ✅ Same animations as swipe gesture

---

#### Test Case 2.7: Action Button - NOPE
**Steps**:
1. Card displayed
2. Tap pink NOPE button

**Expected Result**:
- ✅ Card animates off screen left
- ✅ NOPE stamp appears briefly
- ✅ API call made: `POST /people/{id}/dislike`
- ✅ Next card appears

---

#### Test Case 2.8: Rapid Swiping
**Steps**:
1. Swipe right quickly
2. Immediately swipe next card right
3. Repeat 5 times rapidly

**Expected Result**:
- ✅ All animations complete smoothly
- ✅ No animation conflicts
- ✅ All API calls queued properly
- ✅ Cards don't stack incorrectly
- ✅ No crashes or freezes
- ✅ No duplicate API calls

---

#### Test Case 2.9: No More Cards - Empty State
**Steps**:
1. Swipe through all 20 cards
2. Reach the end

**Expected Result**:
- ✅ Empty state message appears
- ✅ Text: "No more people nearby"
- ✅ Refresh button visible
- ✅ Tap refresh → Load next page (page 2)
- ✅ OR auto-load next page
- ✅ New cards appear

---

#### Test Case 2.10: Loading State
**Steps**:
1. Navigate to Cards screen
2. Observe during API fetch
3. Simulate slow network (throttle)

**Expected Result**:
- ✅ Loading indicator displays
- ✅ Skeleton cards visible (optional)
- ✅ No errors shown
- ✅ Cards appear after load
- ✅ Smooth transition from loading to content

---

#### Test Case 2.11: Error State
**Steps**:
1. Disable network
2. Navigate to Cards screen
3. Or kill backend API

**Expected Result**:
- ❌ Error message displays
- ❌ Text: "Unable to load profiles"
- ❌ Retry button visible
- ✅ Tap retry → Re-attempts fetch
- ✅ Error doesn't crash app

---

#### Test Case 2.12: API Error - Already Liked
**Steps**:
1. Like a user
2. Somehow swipe same user again (if possible)

**Expected Result**:
- ❌ 409 Conflict response
- ❌ Error message: "Already liked this user"
- ✅ Card returns to stack OR
- ✅ Card removed but no action taken

---

#### Test Case 2.13: API Error - Cannot Like Yourself
**Steps**:
1. Current user's profile appears in cards (edge case)
2. Try to like

**Expected Result**:
- ❌ 400 Bad Request
- ❌ Error: "Cannot like yourself"
- ✅ Card returns to stack

---

#### Test Case 2.14: API Error - Unauthorized
**Steps**:
1. Manually delete token from AsyncStorage
2. Try to swipe

**Expected Result**:
- ❌ 401 Unauthorized response
- ✅ Token cleared
- ✅ Navigate to Login screen
- ✅ Error message shown

---

#### Test Case 2.15: Card Stack Visual
**Steps**:
1. Cards screen loaded
2. Observe stack of 3-4 cards

**Expected Result**:
- ✅ Top card: scale 1.0, translateY 0
- ✅ Card 2: scale 0.97, translateY 10px, opacity 0.9
- ✅ Card 3: scale 0.94, translateY 20px, opacity 0.8
- ✅ Card 4: scale 0.91, translateY 30px, opacity 0.7
- ✅ 3D depth effect visible
- ✅ As cards swipe, stack moves up

---

#### Test Case 2.16: Photo Indicators
**Steps**:
1. Card with 5 photos
2. Navigate through photos

**Expected Result**:
- ✅ Indicators update in real-time
- ✅ Current photo: filled dot (●)
- ✅ Other photos: empty dots (○)
- ✅ Smooth transition animation
- ✅ Correct count of dots

---

#### Test Case 2.17: Pagination
**Steps**:
1. Swipe through 20 cards (page 1)
2. Observe when reaching end

**Expected Result**:
- ✅ Automatically loads page 2
- ✅ API call: `/people/recommended?page=2`
- ✅ New cards appear seamlessly
- ✅ No duplicate cards
- ✅ Continues until all pages exhausted

---

### 3. Liked Opponents List Testing

#### Test Case 3.1: View Liked List - With Data
**Steps**:
1. Like 5 users from Cards screen
2. Navigate to "Liked" tab

**Expected Result**:
- ✅ API call: `GET /people/liked?page=1`
- ✅ Grid layout displays (2 columns)
- ✅ All 5 liked users shown
- ✅ Each card shows:
  - Primary photo
  - Name, age
  - Location
  - Distance
  - Timestamp ("Liked 2h ago")
- ✅ Cards are smaller than main cards
- ✅ No swipe gestures work (read-only)
- ✅ No action buttons visible

---

#### Test Case 3.2: Liked List - Empty State
**Steps**:
1. New account with no likes
2. Navigate to Liked tab

**Expected Result**:
- ✅ Empty state message
- ✅ Text: "You haven't liked anyone yet"
- ✅ Icon/illustration (optional)
- ✅ No cards displayed

---

#### Test Case 3.3: Liked List - Pull to Refresh
**Steps**:
1. Liked tab with data
2. Pull down from top

**Expected Result**:
- ✅ Refresh indicator appears
- ✅ API call made: `GET /people/liked?page=1`
- ✅ List updates with new data
- ✅ Indicator disappears after load
- ✅ Smooth animation

---

#### Test Case 3.4: Liked List - Pagination
**Steps**:
1. Like 30+ users
2. Navigate to Liked tab
3. Scroll to bottom

**Expected Result**:
- ✅ First 20 users display
- ✅ Scrolling to bottom loads more
- ✅ API call: `GET /people/liked?page=2`
- ✅ New users append to list
- ✅ No flickering
- ✅ Smooth scroll

---

#### Test Case 3.5: Liked List - Timestamp Formatting
**Steps**:
1. View liked list
2. Check timestamp display

**Expected Result**:
- ✅ Recent: "Just now", "2m ago", "1h ago"
- ✅ Today: "2h ago", "5h ago"
- ✅ Yesterday: "Yesterday"
- ✅ Older: "2 days ago", "3 weeks ago"
- ✅ Uses date-fns library
- ✅ Updates in real-time

---

#### Test Case 3.6: Liked List - Card Tap (Optional)
**Steps**:
1. Tap on a liked user card

**Expected Result**:
- ✅ Opens full profile modal/screen (if implemented)
- ✅ Shows all photos
- ✅ Shows full bio
- ✅ OR no action (read-only)

---

#### Test Case 3.7: Liked List - Performance
**Steps**:
1. Like 100+ users
2. Navigate to Liked tab
3. Scroll rapidly

**Expected Result**:
- ✅ Uses FlashList for performance
- ✅ Smooth 60fps scrolling
- ✅ No lag or stutter
- ✅ Images load efficiently
- ✅ Memory usage reasonable

---

### 4. Cross-Functional Testing

#### Test Case 4.1: Network Connectivity
**Steps**:
1. Use app with WiFi
2. Switch to mobile data
3. Switch to airplane mode
4. Turn airplane mode off

**Expected Result**:
- ✅ Seamless switching between networks
- ✅ Offline: Show error states
- ✅ Online: Resume normal operation
- ✅ API calls retry automatically
- ✅ Cached data displays when offline

---

#### Test Case 4.2: Token Expiration
**Steps**:
1. Login successfully
2. Manually expire token on backend (or wait)
3. Try to swipe a card

**Expected Result**:
- ❌ 401 Unauthorized
- ✅ Token cleared from storage
- ✅ Navigate to Login screen
- ✅ Message: "Session expired, please login again"

---

#### Test Case 4.3: Background/Foreground
**Steps**:
1. App running on Cards screen
2. Press home (background)
3. Wait 5 minutes
4. Open app again

**Expected Result**:
- ✅ App resumes where it left off
- ✅ Token still valid
- ✅ Data refreshed (if stale)
- ✅ No crashes

---

#### Test Case 4.4: Memory Management
**Steps**:
1. Swipe 100+ cards continuously
2. Monitor memory usage

**Expected Result**:
- ✅ Memory usage stays reasonable
- ✅ Old cards cleaned from memory
- ✅ Images unloaded properly
- ✅ No memory leaks
- ✅ App doesn't crash

---

#### Test Case 4.5: Different Screen Sizes
**Steps**:
1. Test on small phone (iPhone SE)
2. Test on large phone (iPhone 15 Pro Max)
3. Test on tablet (iPad)

**Expected Result**:
- ✅ Cards scale appropriately
- ✅ Buttons remain accessible
- ✅ Text readable
- ✅ Images fit properly
- ✅ Layout doesn't break
- ✅ Margins/padding correct

---

#### Test Case 4.6: Orientation Change
**Steps**:
1. Rotate device to landscape
2. Rotate back to portrait

**Expected Result**:
- ✅ Layout adjusts gracefully OR
- ✅ Portrait-only lock (recommended)
- ✅ No crashes
- ✅ State preserved

---

#### Test Case 4.7: Slow Network
**Steps**:
1. Enable Chrome DevTools network throttling
2. Or use real slow connection
3. Use app normally

**Expected Result**:
- ✅ Loading indicators show
- ✅ Timeouts handled gracefully
- ✅ Retry options available
- ✅ No infinite loading
- ✅ App remains responsive

---

### 5. Animation & UX Testing

#### Test Case 5.1: Animation Performance
**Steps**:
1. Swipe cards continuously
2. Monitor frame rate

**Expected Result**:
- ✅ Maintains 60fps
- ✅ No dropped frames
- ✅ Smooth throughout
- ✅ No jank or stutter

---

#### Test Case 5.2: Gesture Responsiveness
**Steps**:
1. Swipe with varying speeds
2. Fast swipes, slow swipes
3. Diagonal swipes

**Expected Result**:
- ✅ Responds instantly to touch
- ✅ No input lag
- ✅ Accurate tracking
- ✅ Works at all speeds

---

#### Test Case 5.3: Simultaneous Actions
**Steps**:
1. Try to swipe while button animation running
2. Tap multiple times quickly

**Expected Result**:
- ✅ Prevents duplicate actions
- ✅ Queues requests properly
- ✅ No race conditions
- ✅ No crashes

---

### 6. Error Handling Testing

#### Test Case 6.1: Malformed API Response
**Steps**:
1. Mock API to return invalid JSON
2. Try to load cards

**Expected Result**:
- ✅ Error caught gracefully
- ✅ Error message shown
- ✅ Retry option available
- ✅ App doesn't crash

---

#### Test Case 6.2: Server Error (500)
**Steps**:
1. Mock API to return 500 error
2. Try any action

**Expected Result**:
- ❌ Error message: "Server error, please try again"
- ✅ Retry button
- ✅ App remains stable

---

#### Test Case 6.3: Network Timeout
**Steps**:
1. Set low timeout (2 seconds)
2. Simulate slow server

**Expected Result**:
- ❌ Timeout error after 15 seconds
- ✅ Error message shown
- ✅ Retry option

---

### 7. Security Testing

#### Test Case 7.1: Token Storage Security
**Steps**:
1. Login successfully
2. Check AsyncStorage

**Expected Result**:
- ✅ Token stored in AsyncStorage
- ⚠️ Consider using expo-secure-store for production
- ✅ Token not visible in logs
- ✅ Token not in plain text in code

---

#### Test Case 7.2: API Request Headers
**Steps**:
1. Intercept network requests
2. Check headers

**Expected Result**:
- ✅ Authorization header present: `Bearer {token}`
- ✅ Content-Type: application/json
- ✅ Accept: application/json

---

### Testing Tools & Commands

**Run Tests** (if unit tests implemented):
```bash
npm test
npm run test:watch
```

**Debug Mode**:
```bash
npm start
# Press 'd' for developer menu
# Enable Remote JS Debugging
```

**Performance Monitoring**:
```bash
# Enable performance monitor in dev menu
# Monitor FPS, memory, JavaScript load
```

**Network Debugging**:
```bash
# Use React Native Debugger
# Or Flipper for advanced debugging
```

---

## 🧪 Testing Checklist

### Authentication Flow
- [ ] Register with valid data creates account
- [ ] Register with invalid data shows errors
- [ ] Login with valid credentials works
- [ ] Login with invalid credentials shows error
- [ ] Token persists after app restart
- [ ] Logout clears token
- [ ] Protected routes redirect to login when no token

### Main Cards Screen
- [ ] Cards load on screen
- [ ] Photos display correctly
- [ ] Tap left side shows previous photo
- [ ] Tap right side shows next photo
- [ ] Photo indicators update (●○○)
- [ ] Swipe right triggers like API
- [ ] Swipe left triggers dislike API
- [ ] LIKE button triggers like API
- [ ] NOPE button triggers dislike API
- [ ] LIKE overlay appears on right swipe
- [ ] NOPE overlay appears on left swipe
- [ ] Card animates off screen
- [ ] Next card appears smoothly
- [ ] "No more cards" shows when empty
- [ ] Loading state displays correctly
- [ ] Error state shows retry option
- [ ] Pagination loads more cards

### Liked List Screen
- [ ] Liked users display correctly
- [ ] Grid layout works (2 columns)
- [ ] Photos display correctly
- [ ] Names and ages show
- [ ] Locations display
- [ ] Timestamps format correctly ("2h ago")
- [ ] Pull to refresh works
- [ ] Pagination loads more
- [ ] Empty state shows when no likes
- [ ] Loading state displays

### General
- [ ] App handles network errors
- [ ] App handles slow connections
- [ ] Images load with placeholders
- [ ] Navigation works correctly
- [ ] Back button works as expected
- [ ] App doesn't crash on errors

---

## 📦 Deliverables

### 1. Source Code
- Clean, organized code following Atomic Design
- All TypeScript types defined
- Proper component structure
- No console errors or warnings

### 2. Documentation
**README.md** must include:
- Setup instructions (npm install commands)
- How to run the app (npm start, npm run android/ios)
- API configuration (how to change base URL)
- Test credentials for backend
- Features implemented
- Known limitations (if any)

### 3. Configuration
**Environment Setup**:
```typescript
// src/constants/api.config.ts
export const API_CONFIG = {
  BASE_URL: 'https://a9fd245c1269.ngrok-free.app/api',
};
```

### 4. App Demo (Optional)
- Screenshots of each screen
- Screen recording showing:
  - Login/Register
  - Card swiping
  - Like/Dislike actions
  - Liked list

---

## 🎯 Evaluation Criteria

### 1. Architecture (30%)
- ✅ Proper Atomic Design implementation
- ✅ Clean component structure
- ✅ Recoil state management working
- ✅ React Query properly integrated
- ✅ Custom hooks for reusability

### 2. UI/UX & Animations (25%)
- ✅ Smooth swipe gestures
- ✅ Professional animations
- ✅ LIKE/NOPE stamps appear correctly
- ✅ Cards stack and animate properly
- ✅ Loading and error states

### 3. API Integration (20%)
- ✅ All endpoints integrated correctly
- ✅ Authentication flow works
- ✅ Token management
- ✅ Error handling
- ✅ Proper request/response handling

### 4. Code Quality (15%)
- ✅ Clean TypeScript code
- ✅ Proper types defined
- ✅ No code duplication
- ✅ Meaningful names
- ✅ Comments where needed

### 5. Functionality (10%)
- ✅ All required features work
- ✅ No critical bugs
- ✅ Handles edge cases
- ✅ Works smoothly

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd native-app

# Install required packages
npm install recoil @tanstack/react-query axios @react-native-async-storage/async-storage @shopify/flash-list date-fns
```

### 2. Configure API

Update API base URL if needed:
```typescript
// src/constants/api.config.ts
export const API_CONFIG = {
  BASE_URL: 'https://a9fd245c1269.ngrok-free.app/api',
};
```

### 3. Run the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS  
npm run ios
```

### 4. Test with Backend

Use test credentials from backend:
```
Email: test@example.com
Password: password123
```

Or register a new account.

---

## 📞 Backend API Documentation

**Swagger URL**: `https://a9fd245c1269.ngrok-free.app/api/documentation`

You can view all endpoints, request/response formats, and test the API directly.

---

## ✅ Final Checklist

### Functionality
- [ ] Splash screen working
- [ ] Login working
- [ ] Register working
- [ ] Token persisted
- [ ] Cards screen showing
- [ ] Swipe left/right working
- [ ] Like/Dislike API calls working
- [ ] Photo navigation working
- [ ] Liked list showing
- [ ] Pull to refresh working

### Architecture
- [ ] Atomic Design structure
- [ ] Recoil atoms created
- [ ] React Query hooks working
- [ ] API client with interceptors
- [ ] Custom hooks implemented
- [ ] TypeScript types defined

### UI/UX
- [ ] Smooth animations
- [ ] LIKE/NOPE overlays
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Professional UI

### Code Quality
- [ ] No TypeScript errors
- [ ] Clean code structure
- [ ] No code duplication
- [ ] Proper naming
- [ ] Comments added

### Documentation
- [ ] README completed
- [ ] Setup instructions clear
- [ ] API config documented

---

**Good luck with your implementation!** 🚀

**Remember**: Focus on the **3 core features** only:
1. Splash screen
2. Main cards with swipe (like/nope)
3. Liked opponents list (read-only)

Keep it simple, clean, and functional! ✨
