
import React from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface HeaderProps {
  onNewNote: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNewNote }) => {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-text-primary">Note Manager</h1>
          </div>
          <div className="flex items-center">
            <button
              onClick={onNewNote}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary transition-colors"
            >
              <PlusIcon className="w-5 h-5 mr-2 -ml-1" />
              New Note
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
