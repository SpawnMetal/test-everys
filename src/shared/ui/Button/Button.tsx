import React from 'react';
import './Button.scss';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  className = ''
}) => {
  return (
    <button
      type={type}
      className={`
        button 
        button--${variant} 
        button--${size} 
        ${disabled ? 'button--disabled' : ''} 
        ${loading ? 'button--loading' : ''} 
        ${className}
      `}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && <span className="button__spinner"></span>}
      {children}
    </button>
  );
};