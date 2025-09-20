import React from 'react';
import { Wallet, TrendingUp, TrendingDown, Plus, Minus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const WalletCard: React.FC = () => {
  const { user, isAdmin } = useAuth();
  
  if (!user) return null;
  
  return (
    <div className="bg-gradient-to-br from-gold/20 to-yellow-600/20 backdrop-blur-lg rounded-xl p-6 border border-gold/30">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gold/20 rounded-lg">
            <Wallet className="w-6 h-6 text-gold" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Central Wallet</h3>
            <p className="text-gray-400 text-sm">Universal Balance</p>
          </div>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="text-3xl font-bold text-gold mb-2">
          ${user.balance.toLocaleString()}
        </div>
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-green-400" />
          <span className="text-green-400 text-sm">+$125.50 this week</span>
        </div>
      </div>
      
      {isAdmin && (
        <div className="flex space-x-3">
          <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Funds</span>
          </button>
          <button className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors">
            <Minus className="w-4 h-4" />
            <span>Deduct</span>
          </button>
        </div>
      )}
    </div>
  );
};