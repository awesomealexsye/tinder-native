import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';

interface UserInfoProps {
  name: string;
  age: number;
  location?: string;
  distance?: number;
  bio?: string;
}

export const UserInfo: React.FC<UserInfoProps> = React.memo(({
  name,
  age,
  location,
  distance,
  bio,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.nameRow}>
        <CustomText variant="h2" color={Colors.white} bold>
          {name}, {age}
        </CustomText>
      </View>
      
      {(location || distance) && (
        <View style={styles.locationRow}>
          <CustomText variant="body" color={Colors.white}>
            📍 {location}
            {distance && ` • ${Math.round(distance)} km away`}
          </CustomText>
        </View>
      )}
      
      {bio && (
        <View style={styles.bioContainer}>
          <CustomText variant="body" color={Colors.white} numberOfLines={3}>
            {bio}
          </CustomText>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  nameRow: {
    marginBottom: 4,
  },
  locationRow: {
    marginBottom: 8,
  },
  bioContainer: {
    marginTop: 8,
  },
});

