import React from 'react';
import './Loading.scss';

interface LoadingProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'medium',
  text = 'Загрузка...',
  className = ''
}) => {
  return (
    <div className={`loading loading--${size} ${className}`}>
      <div className="loading__spinner">
        <div className="loading__spinner-dot"></div>
        <div className="loading__spinner-dot"></div>
        <div className="loading__spinner-dot"></div>
      </div>
      {text && <p className="loading__text">{text}</p>}
    </div>
  );
};