import React from 'react';
import './Footer.scss';

interface FooterProps {
  slogan?: string;
}

export const Footer: React.FC<FooterProps> = ({ 
  slogan = "Слоган" 
}) => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__slogan">{slogan}</p>
      </div>
    </footer>
  );
};