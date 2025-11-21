// Input.types.ts
import React from 'react';
import {
  TextInputProps as RNTextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import type { IconProps } from 'iconsax-react-nativejs';

export type InputType = 'text' | 'password' | 'email' | 'number';
export type IconPosition = 'left' | 'right';

export type IconsaxIconComponent = React.ComponentType<IconProps>;

export interface InputProps
  extends Omit<RNTextInputProps, 'secureTextEntry' | 'keyboardType' | 'onChangeText'> {
  type?: InputType;

  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;

  icon?: IconsaxIconComponent;
  iconPosition?: IconPosition;
  iconColor?: string;
  iconSize?: number;

  // estilos externos (para layout)
  containerStyle?: StyleProp<ViewStyle>;

  // clases tailwind
  inputContainerClassName?: string;
  inputClassName?: string;
  errorTextClassName?: string;

  enableValidation?: boolean;
}
