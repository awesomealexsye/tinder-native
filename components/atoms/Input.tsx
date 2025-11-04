import React from 'react';
import { TextInput, StyleSheet, TextInputProps, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';

interface InputProps extends TextInputProps {
  error?: boolean;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = React.memo(({
  error = false,
  containerStyle,
  style,
  ...props
}) => {
  return (
    <TextInput
      style={[
        styles.input,
        error && styles.inputError,
        containerStyle,
        style,
      ]}
      placeholderTextColor={Colors.textSecondary}
      {...props}
    />
  );
});

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.text,
    backgroundColor: Colors.white,
  },
  inputError: {
    borderColor: Colors.error,
  },
});

