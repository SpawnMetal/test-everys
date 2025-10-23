import React from 'react';
import './Header.scss';

interface HeaderProps {
  logo?: React.ReactNode;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  logo, 
  title = "Логотип" 
}) => {
  return (
    <header className="header">
      <div className="header__content">
        {logo ? (
          <div className="header__logo">{logo}</div>
        ) : (
          <h1 className="header__title">{title}</h1>
        )}
      </div>
    </header>
  );
};