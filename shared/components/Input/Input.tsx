import React, { useEffect, useState } from 'react';
import { View, Text, TextInput as RNTextInput, Pressable } from 'react-native';
import { Eye, EyeSlash } from 'iconsax-react-nativejs';

import { InputProps } from './Input.types';
import { useTextInput } from './hooks/useTextInput.hook';
import { useInputValidation } from './hooks/useInputValidation.hook';

export function TextInput({
  type = 'text',
  placeholder,
  value,
  onChangeText,
  icon: Icon,
  iconPosition = 'left',
  iconColor = '#1e40af',
  iconSize = 20,
  containerStyle,
  inputContainerClassName,
  inputClassName,
  errorTextClassName,
  enableValidation = true,
  ...props
}: InputProps) {
  const {
    isFocused,
    keyboardType,
    secureTextEntry: secureFromType,
    handleFocus,
    handleBlur,
  } = useTextInput(type);

  const { error, sanitize, validate } = useInputValidation(
    type,
    enableValidation
  );

  const [showPassword, setShowPassword] = useState(false);
  const [innerValue, setInnerValue] = useState(value ?? '');

  useEffect(() => {
    if (value !== undefined && value !== innerValue) {
      setInnerValue(value);
    }
  }, [value, innerValue]);

  const effectiveValue = value !== undefined ? value : innerValue;

  const isPassword = type === 'password';
  const secureTextEntry = isPassword ? !showPassword : secureFromType;

  const hasLeftIcon = !!Icon && iconPosition === 'left';
  const hasRightIcon = isPassword || (!!Icon && iconPosition === 'right');
  
  const baseContainer =
    'flex-row items-center rounded-full border-2 px-4 h-13 bg-[#F5F9FE]';
  const stateBorder = error
    ? 'border-red-500'
    : isFocused
    ? 'border-blue-800'
    : 'border-transparent';

  const baseInput = 'flex-1 text-base text-black';

  const handleChangeText = (text: string) => {
    const processed = sanitize(text);
    validate(processed);

    if (onChangeText) {
      onChangeText(processed);
    } else {
      setInnerValue(processed);
    }
  };

  return (
    <View style={containerStyle}>
      <View
        className={`${baseContainer} ${stateBorder} ${
          inputContainerClassName ?? ''
        }`}
      >
        {hasLeftIcon && Icon && (
          <View className="justify-center items-center">
            <Icon color={iconColor} size={iconSize} />
          </View>
        )}

        <RNTextInput
          className={`${baseInput} ${
            hasLeftIcon ? 'ml-2' : ''
          } ${hasRightIcon ? 'mr-2' : ''} ${inputClassName ?? ''}`}
          placeholder={placeholder}
          placeholderTextColor="#1e40af"
          value={effectiveValue}
          onChangeText={handleChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          onFocus={handleFocus}
          onBlur={e => {
            handleBlur();
            validate(effectiveValue);
            props.onBlur?.(e);
          }}
          {...props}
        />

        {isPassword && (
          <Pressable
            onPress={() => setShowPassword(prev => !prev)}
            className="justify-center items-center"
            hitSlop={8}
          >
            {showPassword ? (
              <Eye color={iconColor} size={iconSize} />
            ) : (
              <EyeSlash color={iconColor} size={iconSize} />
            )}
          </Pressable>
        )}

        {!isPassword && Icon && iconPosition === 'right' && (
          <View className="justify-center items-center">
            <Icon color={iconColor} size={iconSize} />
          </View>
        )}
      </View>

      {enableValidation && !!error && (
        <Text
          className={`mt-1 text-xs text-red-600 ${
            errorTextClassName ?? ''
          }`}
        >
          {error}
        </Text>
      )}
    </View>
  );
}
