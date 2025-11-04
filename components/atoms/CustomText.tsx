import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { Colors } from '../../constants/Colors';

interface CustomTextProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  color?: string;
  bold?: boolean;
}

export const CustomText: React.FC<CustomTextProps> = React.memo(({
  variant = 'body',
  color,
  bold = false,
  style,
  children,
  ...props
}) => {
  const textStyle = [
    styles.base,
    styles[variant],
    color && { color },
    bold && styles.bold,
    style,
  ];

  return (
    <RNText style={textStyle} {...props}>
      {children}
    </RNText>
  );
});

const styles = StyleSheet.create({
  base: {
    color: Colors.text,
  },
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  bold: {
    fontWeight: 'bold',
  },
});

