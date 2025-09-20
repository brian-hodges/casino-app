import React from 'react';
import { Home, Gamepad2, Trophy, BarChart, Users, Settings, Wallet } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Sidebar: React.FC = () => {
  const { isAdmin } = useAuth();
  
  const userMenuItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: Gamepad2, label: 'Games', href: '/games' },
    { icon: Trophy, label: 'Rewards', href: '/rewards' },
    { icon: Wallet, label: 'Wallet', href: '/wallet' },
  ];
  
  const adminMenuItems = [
    { icon: BarChart, label: 'Analytics', href: '/admin/analytics' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: Settings, label: 'Settings', href: '/admin/settings' },
  ];
  
  const menuItems = isAdmin ? [...userMenuItems, ...adminMenuItems] : userMenuItems;
  
  return (
    <div className="w-64 bg-black/30 backdrop-blur-lg border-r border-gold/20 min-h-screen fixed left-0 top-16 z-40">
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-gold hover:bg-gold/10 rounded-lg transition-all duration-200 group"
              >
                <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
};