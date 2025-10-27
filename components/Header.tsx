import React, { useState, useRef, useEffect } from 'react';
import { PesaPalLogo, UserIcon } from './icons';

interface User {
    name: string;
    avatarUrl: string;
}

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-gradient-to-r from-primary-dark to-primary p-4 shadow-md sticky top-0 z-20">
      <div className="container mx-auto flex justify-between items-center">
        <PesaPalLogo />
        <div className="relative">
          <button onClick={() => setIsMenuOpen(prev => !prev)} className="w-10 h-10 rounded-full flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-dark focus:ring-white">
            {user ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
                <div className="w-10 h-10 bg-secondary-light rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-primary-dark" />
                </div>
            )}
          </button>
          {isMenuOpen && user && (
            <div ref={menuRef} className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-30 animate-fade-in-down">
              <div className="px-4 py-2 text-sm text-gray-700 border-b">
                Signed in as <br />
                <span className="font-medium">{user.name}</span>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;