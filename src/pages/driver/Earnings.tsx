import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Calendar, IndianRupee, ChevronRight } from 'lucide-react';
import { driverStats } from '@/lib/mockData';

export const DriverEarnings: React.FC = () => {
  const navigate = useNavigate();

  const recentEarnings = [
    { id: 1, date: 'Today', trips: 8, amount: 2450 },
    { id: 2, date: 'Yesterday', trips: 12, amount: 3200 },
    { id: 3, date: 'Jan 13', trips: 10, amount: 2890 },
    { id: 4, date: 'Jan 12', trips: 9, amount: 2650 },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-gradient-to-r from-accent to-accent/80 px-4 py-6 text-accent-foreground">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/driver/home')} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-lg">Earnings</h1>
        </div>
        <div className="text-center">
          <p className="text-sm opacity-80 mb-1">Total Earnings</p>
          <p className="text-4xl font-bold">₹{driverStats.monthlyEarnings.toLocaleString()}</p>
          <p className="text-sm opacity-80 mt-1">This Month</p>
        </div>
      </header>

      <main className="flex-1 p-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Today</span>
            </div>
            <p className="text-2xl font-bold text-foreground">₹{driverStats.todayEarnings}</p>
            <p className="text-xs text-muted-foreground">{driverStats.todayTrips} trips</p>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="text-sm text-muted-foreground">This Week</span>
            </div>
            <p className="text-2xl font-bold text-foreground">₹{driverStats.weeklyEarnings.toLocaleString()}</p>
            <p className="text-xs text-success">+12% from last week</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Recent Earnings</h3>
          </div>
          {recentEarnings.map((item) => (
            <button key={item.id} className="w-full flex items-center gap-4 p-4 border-b border-border last:border-b-0 hover:bg-muted transition-colors">
              <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">{item.date}</p>
                <p className="text-sm text-muted-foreground">{item.trips} trips completed</p>
              </div>
              <span className="font-bold text-foreground">₹{item.amount}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </motion.div>
      </main>
    </div>
  );
};
