import { useState } from 'react';
import { InputType } from '../Input.types';

export const useInputValidation = (type: InputType, enableValidation: boolean) => {
  const [error, setError] = useState<string | null>(null);

  const sanitize = (text: string): string => {
    if (!enableValidation) return text;

    if (type === 'number') {
      return text.replace(/[^0-9]/g, '');
    }

    return text;
  };

  const validate = (text: string) => {
    if (!enableValidation) {
      setError(null);
      return;
    }

    if (!text) {
      setError(null);
      return;
    }

    if (type === 'password') {
      const passwordRegex =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

      if (!passwordRegex.test(text)) {
        setError(
          'La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un caracter especial.'
        );
        return;
      }
    }

    if (type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(text)) {
        setError('Ingresa un correo electrónico válido.');
        return;
      }
    }

    setError(null);
  };

  return {
    error,
    sanitize,
    validate,
  };
};
