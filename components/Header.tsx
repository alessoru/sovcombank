
import React from 'react';

interface HeaderProps {
  isAdminView: boolean;
  onToggleView: (isAdmin: boolean) => void;
  title: string;
  imageUrl: string;
}

export const Header: React.FC<HeaderProps> = ({ isAdminView, onToggleView, title, imageUrl }) => {
  return (
    <header 
      className="relative h-64 sm:h-80 md:h-96 w-full bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative h-full container mx-auto px-4 flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-shadow" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>
          {title}
        </h1>
        <button
          onClick={() => onToggleView(!isAdminView)}
          className="mt-8 px-6 py-3 text-sm font-semibold text-white bg-sky-500 rounded-lg shadow-lg hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-400 transition-all duration-300 transform hover:scale-105"
        >
          {isAdminView ? 'View Gallery' : 'Admin Panel'}
        </button>
      </div>
    </header>
  );
};
