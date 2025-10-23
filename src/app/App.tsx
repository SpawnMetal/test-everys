import React from 'react';
import { AppRouter } from './providers/AppRouter';

export const App: React.FC = () => {
  return (
    <div className="app">
      <AppRouter />
    </div>
  );
};