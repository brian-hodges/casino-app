import React from 'react';
import { Crown, Wallet, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="bg-black/20 backdrop-blur-lg border-b border-gold/20 px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <Crown className="w-8 h-8 text-gold" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-gold to-yellow-400 bg-clip-text text-transparent">
            Royal Casino
          </h1>
        </div>
        
        {user && (
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-black/30 px-4 py-2 rounded-lg">
              <Wallet className="w-5 h-5 text-gold" />
              <span className="text-gold font-semibold">${user.balance.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-300" />
                <span className="text-white">{user.username}</span>
                {isAdmin && (
                  <span className="bg-purple-600 text-white px-2 py-1 text-xs rounded-full">
                    ADMIN
                  </span>
                )}
              </div>
              
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              
              <button 
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};