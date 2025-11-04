# Troubleshooting Guide

## Common Issues and Solutions

### 1. React/Recoil Error: "Cannot read property 'ReactCurrentDispatcher' of undefined"

**Problem**: Recoil doesn't fully support React 19 yet.

**Solution**: The app has been configured to use React 18.2.0. If you see this error:

```bash
npm install react@18.2.0 react-dom@18.2.0 --legacy-peer-deps
```

Then clear cache and restart:
```bash
npx expo start --clear
```

### 2. Metro Bundler Issues

**Problem**: Metro bundler cache issues or stale bundles.

**Solution**:
```bash
# Clear Metro cache
npx expo start --clear

# Or clear all caches
rm -rf node_modules
rm -rf .expo
npm install
npx expo start --clear
```

###3. Node Version Warnings

**Problem**: Warnings about Node version >= 20.19.4 required.

**Solution**:
```bash
# Using nvm (recommended)
nvm install 20.19.4
nvm use 20.19.4

# Verify
node --version
```

**Note**: App works fine with Node 20.19.0, these are just warnings.

### 4. iOS Simulator Not Starting

**Problem**: iOS simulator doesn't launch.

**Solution**:
```bash
# Reset all iOS simulators
xcrun simctl erase all

# Or open specific simulator
open -a Simulator

# Then run
npm run ios
```

### 5. Android Build Errors

**Problem**: Android build fails or emulator issues.

**Solution**:
```bash
# Clean Android build
cd android
./gradlew clean
cd ..

# Run again
npm run android
```

### 6. Dependency Installation Errors

**Problem**: npm install fails with peer dependency conflicts.

**Solution**:
```bash
# Use legacy peer deps
npm install --legacy-peer-deps

# Or force
npm install --force

# If still fails, clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### 7. API Connection Issues

**Problem**: Can't connect to backend API.

**Solution**:

1. Check API URL in `constants/api.config.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: 'https://57e9495b8c55.ngrok-free.app/api',
  TIMEOUT: 15000,
};
```

2. Verify backend is running and accessible
3. Check if ngrok URL has expired (ngrok URLs expire)
4. Test API directly:
```bash
curl https://57e9495b8c55.ngrok-free.app/api/auth/login
```

### 8. Images Not Loading

**Problem**: User photos don't display.

**Solution**:

1. Check if backend returns valid image URLs
2. Verify CORS settings on backend
3. Check network inspector for 404/403 errors
4. Ensure images are publicly accessible

### 9. Animations Not Smooth

**Problem**: Laggy or stuttering animations.

**Solution**:

1. Run on physical device instead of simulator
2. Enable Hermes (should be enabled by default)
3. Check if running in Debug mode (slower)
4. Profile with React DevTools

### 10. "Invariant Violation" Errors

**Problem**: Various invariant violation errors.

**Solution**:
```bash
# Usually cache issues
npx expo start --clear

# If persists
watchman watch-del-all
rm -rf node_modules
npm install
npx expo start --clear
```

### 11. TypeScript Errors

**Problem**: TypeScript compilation errors.

**Solution**:

1. Check `tsconfig.json` is correct
2. Ensure all types are properly imported
3. Restart TypeScript server in IDE
4. Run type check:
```bash
npx tsc --noEmit
```

### 12. Expo Router Navigation Issues

**Problem**: Navigation doesn't work or routes not found.

**Solution**:

1. Check file structure matches Expo Router conventions
2. Ensure files are named correctly
3. Restart Metro bundler
4. Clear cache: `npx expo start --clear`

### 13. Reanimated Errors

**Problem**: "Reanimated 2 failed to create a worklet" or similar.

**Solution**:

1. Ensure Reanimated plugin is in `babel.config.js`:
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'], // Must be last
  };
};
```

2. Clear cache and rebuild:
```bash
npx expo start --clear
```

### 14. AsyncStorage Errors

**Problem**: Can't read/write to AsyncStorage.

**Solution**:

1. Ensure package is installed:
```bash
npm install @react-native-async-storage/async-storage
```

2. Clear storage (dev only):
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
AsyncStorage.clear();
```

### 15. Build Errors for Production

**Problem**: Production build fails.

**Solution**:

1. Check for console.logs and remove them
2. Ensure all environment variables are set
3. Test build locally first:
```bash
npx expo build:ios
# or
npx expo build:android
```

## Getting Help

If none of these solutions work:

1. Check Expo documentation: https://docs.expo.dev
2. Search Expo forums: https://forums.expo.dev
3. Check React Native issues: https://github.com/facebook/react-native/issues
4. Review error logs carefully
5. Try on a different device/simulator

## Debugging Tips

### Enable Debug Mode
```bash
# In app, shake device or:
# iOS: Cmd+D
# Android: Cmd+M

# Then select "Debug JS Remotely"
```

### Check Logs
```bash
# All logs
npx expo start

# iOS logs
npx react-native log-ios

# Android logs
npx react-native log-android
```

### Network Debugging
```bash
# Use Reactotron for advanced debugging
npm install -D reactotron-react-native

# Or use React Native Debugger
# Download from: https://github.com/jhen0409/react-native-debugger
```

## Performance Issues

### Slow Startup
- Clear Metro cache
- Reduce bundle size
- Enable Hermes
- Minimize dependencies

### Slow Animations
- Test on physical device
- Use `React.memo` more
- Optimize Reanimated worklets
- Reduce re-renders

### Large Bundle Size
- Enable tree shaking
- Remove unused dependencies
- Analyze bundle with `npx expo-doctor`

## Clean Slate Reset

If all else fails, complete reset:

```bash
# 1. Clean everything
rm -rf node_modules
rm -rf .expo
rm -rf ios/build
rm -rf android/build
rm package-lock.json

# 2. Reinstall
npm install --legacy-peer-deps

# 3. Clear all caches
watchman watch-del-all
npx expo start --clear

# 4. Reset simulators/emulators
xcrun simctl erase all  # iOS
# Android: Wipe data in AVD Manager
```

## Still Having Issues?

The app has been tested and works. Most issues are environment-related:
- Check Node version (20.19.0+)
- Check npm version (10+)
- Check Expo CLI is up to date
- Try on a different machine/device
- Verify backend API is accessible

