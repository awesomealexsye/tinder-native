import React, { useState } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText } from '../atoms/CustomText';
import { PhotoIndicator } from '../molecules/PhotoIndicator';
import { Colors } from '../../constants/Colors';
import type { LikedUser, RecommendedUser } from '../../types/api.types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ProfileDetailModalProps {
  visible: boolean;
  user: LikedUser | RecommendedUser | null;
  onClose: () => void;
}

export const ProfileDetailModal: React.FC<ProfileDetailModalProps> = React.memo(({
  visible,
  user,
  onClose,
}) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  if (!user) return null;

  const photos = user.photos && user.photos.length > 0
    ? user.photos.sort((a, b) => a.display_order - b.display_order)
    : [];

  const currentPhoto = photos[currentPhotoIndex];
  const photoUrl = currentPhoto?.url || 'https://via.placeholder.com/400x600?text=No+Photo';

  const handlePhotoTap = (event: any) => {
    const { locationX } = event.nativeEvent;
    const halfWidth = SCREEN_WIDTH / 2;

    if (locationX < halfWidth) {
      // Tap left - previous photo
      setCurrentPhotoIndex(prev => Math.max(0, prev - 1));
    } else {
      // Tap right - next photo
      setCurrentPhotoIndex(prev => Math.min(photos.length - 1, prev + 1));
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} bounces={false}>
          {/* Photo Section */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={handlePhotoTap}
            style={styles.photoContainer}
          >
            <Image
              source={{ uri: photoUrl }}
              style={styles.photo}
              resizeMode="cover"
            />

            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.gradient}
            />

            {/* Close Button */}
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <View style={styles.closeIcon}>
                <CustomText variant="h2" color={Colors.white}>
                  ×
                </CustomText>
              </View>
            </TouchableOpacity>

            {/* Photo Indicators */}
            {photos.length > 1 && (
              <View style={styles.photoIndicatorContainer}>
                <PhotoIndicator total={photos.length} currentIndex={currentPhotoIndex} />
              </View>
            )}

            {/* User Info Overlay */}
            <View style={styles.overlayInfo}>
              <CustomText variant="h1" color={Colors.white} bold>
                {user.name}, {user.age}
              </CustomText>
              {user.location && (
                <CustomText variant="body" color={Colors.white}>
                  📍 {user.location}
                  {user.distance_km && ` • ${Math.round(user.distance_km)} km away`}
                </CustomText>
              )}
            </View>
          </TouchableOpacity>

          {/* Bio Section */}
          {user.bio && (
            <View style={styles.section}>
              <CustomText variant="h3" bold style={styles.sectionTitle}>
                About
              </CustomText>
              <CustomText variant="body" style={styles.bioText}>
                {user.bio}
              </CustomText>
            </View>
          )}

          {/* Additional Info */}
          <View style={styles.section}>
            <CustomText variant="h3" bold style={styles.sectionTitle}>
              Details
            </CustomText>
            <View style={styles.detailRow}>
              <CustomText variant="body" color={Colors.textSecondary}>
                Age
              </CustomText>
              <CustomText variant="body" bold>
                {user.age}
              </CustomText>
            </View>
            {user.location && (
              <View style={styles.detailRow}>
                <CustomText variant="body" color={Colors.textSecondary}>
                  Location
                </CustomText>
                <CustomText variant="body" bold>
                  {user.location}
                </CustomText>
              </View>
            )}
            {user.distance_km !== undefined && (
              <View style={styles.detailRow}>
                <CustomText variant="body" color={Colors.textSecondary}>
                  Distance
                </CustomText>
                <CustomText variant="body" bold>
                  {Math.round(user.distance_km)} km away
                </CustomText>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  photoContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.6,
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.lightGray,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIndicatorContainer: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  overlayInfo: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    gap: 8,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  bioText: {
    lineHeight: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
});

