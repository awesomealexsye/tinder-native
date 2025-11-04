import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, RefreshControl, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { formatDistanceToNow } from 'date-fns';
import { CustomText } from '../../components/atoms/CustomText';
import { Spinner } from '../../components/atoms/Spinner';
import { Button } from '../../components/atoms/Button';
import { ProfileDetailModal } from '../../components/organisms/ProfileDetailModal';
import { useLikedUsers } from '../../hooks/useLikedUsers';
import { Colors } from '../../constants/Colors';
import type { LikedUser } from '../../types/api.types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2 columns with padding
const CARD_HEIGHT = CARD_WIDTH * 1.4;

export default function LikedScreen() {
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<LikedUser | null>(null);
  const { data, isLoading, error, refetch, isFetching } = useLikedUsers({ page, perPage: 20 });

  // Debug logging
  useEffect(() => {
    console.log('📊 Liked Screen - Data:', data);
    console.log('📊 Liked Screen - IsLoading:', isLoading);
    console.log('📊 Liked Screen - Error:', error);
  }, [data, isLoading, error]);

  const users = data?.data || [];
  const hasMore = data?.meta && data.meta.current_page < data.meta.last_page;
  
  console.log('👥 Liked Screen - Users array:', users);
  console.log('👥 Liked Screen - Users count:', users.length);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !isFetching) {
      setPage(p => p + 1);
    }
  }, [hasMore, isFetching]);

  const handleRefresh = useCallback(() => {
    setPage(1);
    refetch();
  }, [refetch]);

  const renderItem = useCallback(({ item }: { item: LikedUser }) => {
    const primaryPhoto = item.photos?.find(p => p.is_primary) || item.photos?.[0];
    const photoUrl = primaryPhoto?.url || 'https://via.placeholder.com/400x600?text=No+Photo';
    const likedTime = item.liked_at 
      ? formatDistanceToNow(new Date(item.liked_at), { addSuffix: true })
      : 'Recently';

    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => setSelectedUser(item)}
        activeOpacity={0.9}
      >
        <Image source={{ uri: photoUrl }} style={styles.cardImage} resizeMode="cover" />
        <View style={styles.cardInfo}>
          <CustomText variant="body" bold numberOfLines={1}>
            {item.name}, {item.age}
          </CustomText>
          {item.location && (
            <CustomText variant="caption" numberOfLines={1}>
              📍 {item.location}
            </CustomText>
          )}
          <CustomText variant="caption" color={Colors.primary}>
            ❤️ {likedTime}
          </CustomText>
        </View>
      </TouchableOpacity>
    );
  }, []);

  const renderEmpty = useCallback(() => {
    if (isLoading) return null;
    
    return (
      <View style={styles.emptyContainer}>
        <CustomText variant="h2" style={styles.emptyTitle}>
          You haven't liked anyone yet
        </CustomText>
        <CustomText variant="body" color={Colors.textSecondary} style={styles.emptySubtext}>
          Start swiping to find your match!
        </CustomText>
      </View>
    );
  }, [isLoading]);

  if (isLoading && page === 1) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <CustomText variant="h2" color={Colors.primary} bold>
            Liked
          </CustomText>
        </View>
        <Spinner />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <CustomText variant="h2" color={Colors.primary} bold>
            Liked
          </CustomText>
        </View>
        <View style={styles.centerContent}>
          <CustomText variant="h3" color={Colors.error} style={styles.errorText}>
            Unable to load liked users
          </CustomText>
          <Button title="Retry" onPress={handleRefresh} style={styles.retryButton} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <CustomText variant="h2" color={Colors.primary} bold>
          Liked
        </CustomText>
        {data?.meta && (
          <CustomText variant="caption" color={Colors.textSecondary}>
            {data.meta.total} {data.meta.total === 1 ? 'person' : 'people'}
          </CustomText>
        )}
      </View>

      <ProfileDetailModal
        visible={selectedUser !== null}
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      <FlashList
        data={users}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        estimatedItemSize={CARD_HEIGHT + 20}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && page === 1}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
          />
        }
        ListFooterComponent={
          isFetching && page > 1 ? (
            <View style={styles.footerLoader}>
              <Spinner size="small" />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80,
  },
  card: {
    width: CARD_WIDTH,
    marginBottom: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: CARD_HEIGHT,
    backgroundColor: Colors.lightGray,
  },
  cardInfo: {
    padding: 12,
    gap: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    textAlign: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButton: {
    minWidth: 120,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});

