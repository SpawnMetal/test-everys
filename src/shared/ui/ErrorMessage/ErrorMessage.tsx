import React from 'react';
import './ErrorMessage.scss';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  className = ''
}) => {
  return (
    <div className={`error-message ${className}`}>
      <div className="error-message__content">
        <div className="error-message__icon">⚠️</div>
        <div className="error-message__text">
          <h3 className="error-message__title">Ошибка</h3>
          <p className="error-message__description">{message}</p>
        </div>
      </div>
      
      {onRetry && (
        <div className="error-message__actions">
          <button 
            className="error-message__retry-button"
            onClick={onRetry}
          >
            Попробовать снова
          </button>
        </div>
      )}
    </div>
  );
};