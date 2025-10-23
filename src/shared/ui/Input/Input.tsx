import React from 'react';
import './Input.scss';

interface InputProps {
  type?: 'text' | 'number' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  value,
  onChange,
  placeholder,
  label,
  error,
  disabled = false,
  className = ''
}) => {
  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label className="input-group__label">
          {label}
        </label>
      )}
      
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          input-group__input
          ${error ? 'input-group__input--error' : ''}
          ${disabled ? 'input-group__input--disabled' : ''}
        `}
      />
      
      {error && (
        <span className="input-group__error">
          {error}
        </span>
      )}
    </div>
  );
};