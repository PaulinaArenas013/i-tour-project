import { useState } from 'react';
import { InputType } from '../Input.types';
import { getKeyboardType, getSecureTextEntry } from '../utils/Input.utils';

export const useTextInput = (type: InputType = 'text') => {
  const [isFocused, setIsFocused] = useState(false);

  const keyboardType = getKeyboardType(type);
  const secureTextEntry = getSecureTextEntry(type);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  return {
    isFocused,
    keyboardType,
    secureTextEntry,
    handleFocus,
    handleBlur,
  };
};
