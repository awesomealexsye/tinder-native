import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Colors } from '../../constants/Colors';

interface ActionButtonProps {
  type: 'like' | 'nope';
  onPress: () => void;
  size?: 'small' | 'large';
}

export const ActionButton: React.FC<ActionButtonProps> = React.memo(({
  type,
  onPress,
  size = 'large',
}) => {
  const isLike = type === 'like';
  const buttonSize = size === 'large' ? 70 : 50;
  const iconSize = size === 'large' ? 32 : 24;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          width: buttonSize,
          height: buttonSize,
          backgroundColor: isLike ? Colors.like : Colors.nope,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        {isLike ? (
          <View style={[styles.heart, { width: iconSize, height: iconSize }]} />
        ) : (
          <View style={[styles.cross, { width: iconSize, height: iconSize }]} />
        )}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  button: {
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  heart: {
    // Simple heart representation
    backgroundColor: Colors.white,
    borderRadius: 4,
  },
  cross: {
    // Simple X representation
    backgroundColor: Colors.white,
    borderRadius: 4,
  },
});

