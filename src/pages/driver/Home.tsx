import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Truck, Power, IndianRupee, TrendingUp, MapPin, Clock, Check, X } from 'lucide-react';
import { driverStats, tripRequests } from '@/lib/mockData';
import { BottomNav } from '@/components/ui/MobileLayout';

export const DriverHome: React.FC = () => {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(true);
  const [showRequest, setShowRequest] = useState(true);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-gradient-to-r from-primary to-primary/80 px-4 py-6 text-primary-foreground">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-80">Welcome back</p>
              <h2 className="font-semibold">Rajesh Kumar</h2>
            </div>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${isOnline ? 'bg-success text-success-foreground' : 'bg-white/20'}`}
          >
            <Power className="w-4 h-4" />
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">₹{driverStats.todayEarnings}</p>
            <p className="text-xs opacity-80">Today</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{driverStats.todayTrips}</p>
            <p className="text-xs opacity-80">Trips</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{driverStats.rating}</p>
            <p className="text-xs opacity-80">Rating</p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">
        {showRequest && isOnline ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-card rounded-2xl p-4 shadow-card border-2 border-accent mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-accent">New Trip Request</span>
              <span className="text-lg font-bold text-foreground">₹{tripRequests[0].fare}</span>
            </div>
            <div className="flex gap-3 mb-4">
              <div className="flex flex-col items-center py-1">
                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                <div className="w-0.5 h-8 bg-border my-1" />
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
              </div>
              <div className="flex-1 space-y-2 text-sm">
                <p className="text-foreground">{tripRequests[0].pickup}</p>
                <p className="text-foreground">{tripRequests[0].drop}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <span>{tripRequests[0].distance}</span>
              <span>•</span>
              <span>{tripRequests[0].estimatedTime}</span>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowRequest(false)} className="flex-1 h-12 rounded-xl bg-muted flex items-center justify-center gap-2 text-foreground font-medium">
                <X className="w-5 h-5" /> Reject
              </button>
              <button onClick={() => navigate('/driver/trip')} className="flex-1 h-12 rounded-xl bg-success text-success-foreground flex items-center justify-center gap-2 font-medium">
                <Check className="w-5 h-5" /> Accept
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">{isOnline ? 'Waiting for trips...' : 'You are offline'}</h3>
            <p className="text-sm text-muted-foreground">{isOnline ? 'New requests will appear here' : 'Go online to receive trip requests'}</p>
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="font-semibold text-foreground mb-3">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-muted rounded-xl">
              <TrendingUp className="w-5 h-5 text-success mb-2" />
              <p className="text-lg font-bold text-foreground">{driverStats.acceptanceRate}%</p>
              <p className="text-xs text-muted-foreground">Acceptance Rate</p>
            </div>
            <div className="p-3 bg-muted rounded-xl">
              <IndianRupee className="w-5 h-5 text-primary mb-2" />
              <p className="text-lg font-bold text-foreground">₹{driverStats.weeklyEarnings}</p>
              <p className="text-xs text-muted-foreground">This Week</p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border">
        <BottomNav
          items={[
            { icon: <Truck className="w-5 h-5" />, label: 'Home', active: true, onClick: () => {} },
            { icon: <IndianRupee className="w-5 h-5" />, label: 'Earnings', onClick: () => navigate('/driver/earnings') },
            { icon: <Clock className="w-5 h-5" />, label: 'History', onClick: () => {} },
            { icon: <Truck className="w-5 h-5" />, label: 'Profile', onClick: () => navigate('/driver/profile') },
          ]}
        />
      </footer>
    </div>
  );
};
