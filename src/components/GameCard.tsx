import React from 'react';
import { Play, Star } from 'lucide-react';

interface GameCardProps {
  title: string;
  image: string;
  category: string;
  rating: number;
  isNew?: boolean;
  onClick: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ 
  title, 
  image, 
  category, 
  rating, 
  isNew = false,
  onClick 
}) => {
  return (
    <div className="group relative bg-black/20 backdrop-blur-lg rounded-xl overflow-hidden border border-gray-700/50 hover:border-gold/50 transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className="relative h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />
        {isNew && (
          <span className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 text-xs font-bold rounded-full">
            NEW
          </span>
        )}
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={onClick}
            className="bg-gold hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transform scale-0 group-hover:scale-100 transition-transform"
          >
            <Play className="w-5 h-5" />
            <span>Play Now</span>
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
        <p className="text-gray-400 text-sm mb-2">{category}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-gold font-medium">{rating.toFixed(1)}</span>
          </div>
          <span className="text-green-400 text-sm font-medium">Available</span>
        </div>
      </div>
    </div>
  );
};