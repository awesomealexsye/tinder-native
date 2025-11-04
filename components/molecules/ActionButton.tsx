import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/Colors';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ActionButtonProps {
  type: 'like' | 'nope' | 'superLike' | 'rewind' | 'boost';
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = React.memo(({
  type,
  onPress,
  size = 'large',
  disabled = false,
}) => {
  const scale = useSharedValue(1);

  const buttonConfig = getButtonConfig(type);
  const sizeConfig = getSizeConfig(size);

  const handlePressIn = () => {
    scale.value = withSpring(0.85, {
      damping: 15,
      stiffness: 300,
    });
  };

  const handlePressOut = () => {
    scale.value = withSequence(
      withSpring(1.05, {
        damping: 10,
        stiffness: 300,
      }),
      withSpring(1, {
        damping: 15,
        stiffness: 300,
      })
    );
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchable
      style={[
        styles.button,
        {
          width: sizeConfig.size,
          height: sizeConfig.size,
          backgroundColor: disabled ? Colors.lightGray : buttonConfig.backgroundColor,
        },
        buttonConfig.shadow,
        animatedStyle,
      ]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      disabled={disabled}
    >
      <Ionicons
        name={buttonConfig.iconName as any}
        size={sizeConfig.iconSize}
        color={disabled ? Colors.darkGray : Colors.white}
      />
    </AnimatedTouchable>
  );
});

const getButtonConfig = (type: string) => {
  const configs = {
    like: {
      iconName: 'heart',
      backgroundColor: Colors.like,
      shadow: {
        shadowColor: Colors.like,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      },
    },
    nope: {
      iconName: 'close',
      backgroundColor: Colors.nope,
      shadow: {
        shadowColor: Colors.nope,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      },
    },
    superLike: {
      iconName: 'star',
      backgroundColor: Colors.superLike,
      shadow: {
        shadowColor: Colors.superLike,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      },
    },
    rewind: {
      iconName: 'arrow-undo',
      backgroundColor: Colors.rewind,
      shadow: {
        shadowColor: Colors.rewind,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      },
    },
    boost: {
      iconName: 'flash',
      backgroundColor: Colors.boost,
      shadow: {
        shadowColor: Colors.boost,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      },
    },
  };

  return configs[type as keyof typeof configs] || configs.like;
};

const getSizeConfig = (size: string) => {
  const sizes = {
    small: { size: 50, iconSize: 22 },
    medium: { size: 60, iconSize: 28 },
    large: { size: 70, iconSize: 34 },
  };

  return sizes[size as keyof typeof sizes] || sizes.large;
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
});
