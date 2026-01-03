import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Navigation,
  Search,
  Clock,
  Star,
  Home as HomeIcon,
  Briefcase,
  Warehouse,
  Menu,
  Bell,
  User,
  Package,
} from 'lucide-react';
import { savedAddresses } from '@/lib/mockData';
import { BottomNav } from '@/components/ui/MobileLayout';

export const CustomerHome: React.FC = () => {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [activeTab, setActiveTab] = useState('home');

  const getAddressIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'home':
        return <HomeIcon className="w-4 h-4" />;
      case 'office':
        return <Briefcase className="w-4 h-4" />;
      case 'warehouse':
        return <Warehouse className="w-4 h-4" />;
      default:
        return <MapPin className="w-4 h-4" />;
    }
  };

  const handleBookNow = () => {
    navigate('/customer/vehicle-select');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <div>
              <p className="text-sm text-muted-foreground">Good Morning</p>
              <h2 className="font-semibold text-foreground">Priya Sharma</h2>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        {/* Location Inputs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-6"
        >
          <div className="flex gap-3">
            <div className="flex flex-col items-center py-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-0.5 h-10 bg-border my-1" />
              <div className="w-3 h-3 rounded-full bg-accent" />
            </div>

            <div className="flex-1 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Drop location"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleBookNow}
            className="w-full mt-4 h-12 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-glow"
          >
            Book Now
          </button>
        </motion.div>

        {/* Saved Addresses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Saved Addresses</h3>
            <button className="text-sm text-primary font-medium">+ Add New</button>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {savedAddresses.map((address, index) => (
              <motion.button
                key={address.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => setPickup(address.address)}
                className="flex-shrink-0 bg-card rounded-xl p-3 border border-border hover:border-primary/30 transition-colors min-w-[160px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center text-primary">
                    {getAddressIcon(address.label)}
                  </div>
                  <span className="font-medium text-foreground">{address.label}</span>
                </div>
                <p className="text-xs text-muted-foreground text-left line-clamp-2">
                  {address.address}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Recent Bookings</h3>
            <button 
              onClick={() => navigate('/customer/history')}
              className="text-sm text-primary font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {[1, 2].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                className="bg-card rounded-xl p-4 border border-border"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success-light flex items-center justify-center">
                    <Clock className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-foreground">Koramangala → Whitefield</h4>
                      <span className="text-sm font-semibold text-foreground">₹349</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Mini Truck • Jan 15, 2024</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                      <span className="text-xs text-muted-foreground">4.8 • Rajesh Kumar</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border safe-area-inset">
        <BottomNav
          items={[
            {
              icon: <HomeIcon className="w-5 h-5" />,
              label: 'Home',
              active: activeTab === 'home',
              onClick: () => setActiveTab('home'),
            },
            {
              icon: <Package className="w-5 h-5" />,
              label: 'Orders',
              active: activeTab === 'orders',
              onClick: () => navigate('/customer/history'),
            },
            {
              icon: <Bell className="w-5 h-5" />,
              label: 'Alerts',
              active: activeTab === 'alerts',
              onClick: () => setActiveTab('alerts'),
            },
            {
              icon: <User className="w-5 h-5" />,
              label: 'Profile',
              active: activeTab === 'profile',
              onClick: () => navigate('/customer/profile'),
            },
          ]}
        />
      </footer>
    </div>
  );
};
