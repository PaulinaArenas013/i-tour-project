import { InputType } from '../Input.types';
import { KeyboardTypeOptions } from 'react-native';

export const getKeyboardType = (type: InputType): KeyboardTypeOptions => {
  switch (type) {
    case 'email':
      return 'email-address';
    case 'number':
      return 'numeric';
    default:
      return 'default';
  }
};

export const getSecureTextEntry = (type: InputType): boolean => {
  return type === 'password';
};
