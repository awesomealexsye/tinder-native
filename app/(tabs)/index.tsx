import React, { useState, useCallback, useMemo, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { SwipeCard, SwipeCardRef } from '../../components/organisms/SwipeCard';
import { ActionButton } from '../../components/molecules/ActionButton';
import { CustomText } from '../../components/atoms/CustomText';
import { Spinner } from '../../components/atoms/Spinner';
import { Button } from '../../components/atoms/Button';
import { useRecommendedUsers } from '../../hooks/useRecommendedUsers';
import { useLikeUser } from '../../hooks/useLikeUser';
import { useDislikeUser } from '../../hooks/useDislikeUser';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/Colors';

export default function CardsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [page, setPage] = useState(1);
  const { data, isLoading, error, refetch } = useRecommendedUsers({ page, perPage: 20 });
  const { mutate: likeUser, isPending: isLiking } = useLikeUser();
  const { mutate: dislikeUser, isPending: isDisliking } = useDislikeUser();
  const { logout, user } = useAuth();
  
  const currentCardRef = useRef<SwipeCardRef>(null);

  const users = useMemo(() => {
    const topLevel = (data as any)?.data;
    if (Array.isArray(topLevel)) return topLevel;
    const nested = (data as any)?.data?.data;
    return Array.isArray(nested) ? nested : [];
  }, [data]);
  const meta = useMemo(() => (data as any)?.meta ?? (data as any)?.data?.meta, [data]);
  const visibleCards = useMemo(() => users.slice(Math.max(0, currentIndex), Math.max(0, currentIndex) + 4), [users, currentIndex]);

  const handleLike = useCallback((userId: number) => {
    likeUser(userId, {
      onSuccess: () => {
        setCurrentIndex(prev => {
          const next = prev + 1;
          // Load next page when running low on cards
          if (next >= users.length - 5 && meta && meta.current_page < meta.last_page) {
            setPage(p => p + 1);
          }
          return next;
        });
      },
      onError: (error: any) => {
        Alert.alert('Error', error.response?.data?.message || 'Failed to like user');
      },
    });
  }, [likeUser, users.length, meta]);

  const handleDislike = useCallback((userId: number) => {
    dislikeUser(userId, {
      onSuccess: () => {
        setCurrentIndex(prev => {
          const next = prev + 1;
          // Load next page when running low on cards
          if (next >= users.length - 5 && meta && meta.current_page < meta.last_page) {
            setPage(p => p + 1);
          }
          return next;
        });
      },
      onError: (error: any) => {
        Alert.alert('Error', error.response?.data?.message || 'Failed to dislike user');
      },
    });
  }, [dislikeUser, users.length, meta]);

  const handleLikeButton = useCallback(() => {
    if (visibleCards[0] && !isLiking && currentCardRef.current) {
      currentCardRef.current.swipeRight();
    }
  }, [visibleCards, isLiking]);

  const handleDislikeButton = useCallback(() => {
    if (visibleCards[0] && !isDisliking && currentCardRef.current) {
      currentCardRef.current.swipeLeft();
    }
  }, [visibleCards, isDisliking]);

  const handleLogout = useCallback(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: logout, style: 'destructive' },
      ]
    );
  }, [logout]);

  if (isLoading && currentIndex === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Spinner />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <CustomText variant="h3" color={Colors.error} style={styles.errorText}>
            Unable to load profiles
          </CustomText>
          <CustomText variant="body" color={Colors.textSecondary} style={styles.errorSubtext}>
            Please check your connection and try again
          </CustomText>
          <Button title="Retry" onPress={() => refetch()} style={styles.retryButton} />
        </View>
      </SafeAreaView>
    );
  }

  if (currentIndex >= users.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <CustomText variant="h2" style={styles.emptyTitle}>
            No more people nearby
          </CustomText>
          <CustomText variant="body" color={Colors.textSecondary} style={styles.emptySubtext}>
            Check back later for new matches
          </CustomText>
          <Button 
            title="Refresh" 
            onPress={() => {
              setCurrentIndex(0);
              setPage(1);
              refetch();
            }} 
            style={styles.refreshButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/tinder-logo.png')}
          style={styles.logoImage}
          contentFit="contain"
        />
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={28} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Card Stack */}
      <View style={styles.cardContainer}>
        {visibleCards.slice(0, 3).reverse().map((user, reverseIndex) => {
          const index = visibleCards.slice(0, 3).length - 1 - reverseIndex;
          return (
            <SwipeCard
              key={user.id}
              ref={index === 0 ? currentCardRef : null}
              user={user}
              onLike={() => handleLike(user.id)}
              onDislike={() => handleDislike(user.id)}
              cardIndex={index}
            />
          );
        })}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <ActionButton 
          type="rewind" 
          onPress={() => {}} 
          size="medium"
          disabled={true}
        />
        <ActionButton 
          type="nope" 
          onPress={handleDislikeButton}
          size="large"
        />
        <ActionButton 
          type="superLike" 
          onPress={() => {}} 
          size="medium"
          disabled={true}
        />
        <ActionButton 
          type="like" 
          onPress={handleLikeButton}
          size="large"
        />
        <ActionButton 
          type="boost" 
          onPress={() => {}} 
          size="medium"
          disabled={true}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.background,
    zIndex: 100,
  },
  logoImage: {
    width: 120,
    height: 40,
  },
  logoutButton: {
    padding: 8,
    borderRadius: 20,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 16,
    backgroundColor: Colors.background,
    marginBottom: 8,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButton: {
    minWidth: 120,
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    marginBottom: 24,
    textAlign: 'center',
  },
  refreshButton: {
    minWidth: 120,
  },
});

