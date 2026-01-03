import React from 'react';
import { motion } from 'framer-motion';
import { Truck, User, Settings, ChevronRight } from 'lucide-react';

interface AppSelectorProps {
  onSelect: (app: 'customer' | 'driver' | 'admin') => void;
}

const apps = [
  {
    id: 'customer' as const,
    title: 'Customer App',
    description: 'Book and track your deliveries',
    icon: User,
    gradient: 'from-primary to-primary/80',
  },
  {
    id: 'driver' as const,
    title: 'Driver App',
    description: 'Accept trips and earn money',
    icon: Truck,
    gradient: 'from-accent to-accent/80',
  },
  {
    id: 'admin' as const,
    title: 'Admin Panel',
    description: 'Manage operations & analytics',
    icon: Settings,
    gradient: 'from-foreground to-foreground/80',
  },
];

export const AppSelector: React.FC<AppSelectorProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
          <Truck className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">SwiftMove</h1>
        <p className="text-muted-foreground">On-Demand Logistics Platform</p>
      </motion.div>

      <div className="w-full max-w-md space-y-4">
        {apps.map((app, index) => (
          <motion.button
            key={app.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onClick={() => onSelect(app.id)}
            className="w-full bg-card rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-4 group border border-border hover:border-primary/30"
          >
            <div
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
            >
              <app.icon className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-foreground text-lg">{app.title}</h3>
              <p className="text-sm text-muted-foreground">{app.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-sm text-muted-foreground"
      >
        Demo Version • All data is simulated
      </motion.p>
    </div>
  );
};
