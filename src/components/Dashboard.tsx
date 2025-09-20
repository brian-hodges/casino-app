import React from 'react';
import { Layout } from './Layout';
import { WalletCard } from './WalletCard';
import { GameCard } from './GameCard';
import { StatsCard } from './StatsCard';
import { useAuth } from '../hooks/useAuth';
import { Gamepad2, Trophy, TrendingUp, Users } from 'lucide-react';

const featuredGames = [
  {
    id: 1,
    title: "Mega Fortune Wheel",
    image: "https://images.pexels.com/photos/7665295/pexels-photo-7665295.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "Slots",
    rating: 4.8,
    isNew: true
  },
  {
    id: 2,
    title: "Royal Blackjack",
    image: "https://images.pexels.com/photos/6146940/pexels-photo-6146940.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "Card Games",
    rating: 4.6
  },
  {
    id: 3,
    title: "Diamond Rush",
    image: "https://images.pexels.com/photos/7665298/pexels-photo-7665298.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "Slots",
    rating: 4.9
  },
  {
    id: 4,
    title: "Golden Roulette",
    image: "https://images.pexels.com/photos/6146942/pexels-photo-6146942.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "Roulette",
    rating: 4.7
  }
];

export const Dashboard: React.FC = () => {
  const { user, isAdmin } = useAuth();
  
  const handleGameClick = (gameId: number) => {
    console.log(`Launching game ${gameId} with centralized wallet`);
  };
  
  return (
    <Layout showSidebar>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-gray-400">Ready to win big? Your games await.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <WalletCard />
          </div>
          <div className="space-y-4">
            <StatsCard
              title="Games Played"
              value="24"
              icon={Gamepad2}
              trend="+12%"
              color="blue"
            />
            <StatsCard
              title="Rewards Earned"
              value="$1,250"
              icon={Trophy}
              trend="+24%"
              color="purple"
            />
          </div>
        </div>
        
        {isAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard
              title="Total Users"
              value="1,247"
              icon={Users}
              trend="+5.6%"
              color="green"
            />
            <StatsCard
              title="Platform Revenue"
              value="$24,500"
              icon={TrendingUp}
              trend="+18.2%"
              color="gold"
            />
            <StatsCard
              title="Active Games"
              value="28"
              icon={Gamepad2}
              trend="+3"
              color="purple"
            />
          </div>
        )}
        
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-4">Featured Games</h2>
          <p className="text-gray-400 mb-6">All games use your centralized wallet balance</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGames.map((game) => (
              <GameCard
                key={game.id}
                title={game.title}
                image={game.image}
                category={game.category}
                rating={game.rating}
                isNew={game.isNew}
                onClick={() => handleGameClick(game.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};