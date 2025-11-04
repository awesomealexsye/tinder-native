import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SwipeCard } from '../../components/organisms/SwipeCard';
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
    if (visibleCards[0] && !isLiking) {
      handleLike(visibleCards[0].id);
    }
  }, [visibleCards, handleLike, isLiking]);

  const handleDislikeButton = useCallback(() => {
    if (visibleCards[0] && !isDisliking) {
      handleDislike(visibleCards[0].id);
    }
  }, [visibleCards, handleDislike, isDisliking]);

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
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <CustomText variant="h2" color={Colors.primary} bold>
          Tinder
        </CustomText>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <CustomText variant="body" color={Colors.error}>
            Logout
          </CustomText>
        </TouchableOpacity>
      </View>

      {/* Card Stack */}
      <View style={styles.cardContainer}>
        {visibleCards.map((user, index) => (
          <SwipeCard
            key={user.id}
            user={user}
            onLike={() => handleLike(user.id)}
            onDislike={() => handleDislike(user.id)}
            cardIndex={index}
          />
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <ActionButton 
          type="nope" 
          onPress={handleDislikeButton}
          size="large"
        />
        <ActionButton 
          type="like" 
          onPress={handleLikeButton}
          size="large"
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logoutButton: {
    padding: 8,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 40,
    gap: 40,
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

