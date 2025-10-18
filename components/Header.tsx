
import React from 'react';
import { UserButton } from '@clerk/clerk-react';
import { CameraIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary/50 backdrop-blur-sm sticky top-0 z-10">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <CameraIcon className="w-8 h-8 text-accent" />
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            AI Image Generator
          </h1>
        </div>
        <div className="flex items-center">
            <UserButton afterSignOutUrl="/" />
        </div>
      </nav>
    </header>
  );
};

export default Header;
