import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';

interface UserInfoProps {
  name: string;
  age: number;
  location?: string;
  distance?: number;
  bio?: string;
  verified?: boolean;
}

export const UserInfo: React.FC<UserInfoProps> = React.memo(({
  name,
  age,
  location,
  distance,
  bio,
  verified = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.nameRow}>
        <CustomText variant="h1" color={Colors.white} bold style={styles.name}>
          {name}, {age}
        </CustomText>
        {verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={18} color={Colors.white} />
          </View>
        )}
      </View>
      
      {(location || distance !== undefined) && (
        <View style={styles.locationRow}>
          <Ionicons name="location" size={16} color={Colors.white} style={styles.locationIcon} />
          <CustomText variant="body" color={Colors.white} style={styles.locationText}>
            {location}
            {distance !== undefined && distance > 0 && ` • ${Math.round(distance)} km away`}
          </CustomText>
        </View>
      )}
      
      {bio && (
        <View style={styles.bioContainer}>
          <CustomText variant="body" color={Colors.white} numberOfLines={3} style={styles.bioText}>
            {bio}
          </CustomText>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    paddingBottom: 24,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 34,
    fontWeight: '800',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  verifiedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.superLike,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationIcon: {
    marginRight: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  bioContainer: {
    marginTop: 4,
  },
  bioText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
