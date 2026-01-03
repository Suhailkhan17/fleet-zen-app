import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, MapPin, CreditCard, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

export const CustomerProfile: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: 'Edit Profile', path: '' },
    { icon: MapPin, label: 'Saved Addresses', path: '' },
    { icon: CreditCard, label: 'Payment Methods', path: '' },
    { icon: Bell, label: 'Notifications', path: '' },
    { icon: Shield, label: 'Privacy & Security', path: '' },
    { icon: HelpCircle, label: 'Help & Support', path: '/customer/support' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/customer/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground text-lg">Profile & Settings</h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-5 shadow-card border border-border mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground text-lg">Priya Sharma</h2>
              <p className="text-sm text-muted-foreground">+91 98765 43210</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => item.path && navigate(item.path)}
              className="w-full flex items-center gap-3 p-4 border-b border-border last:border-b-0 hover:bg-muted transition-colors"
            >
              <item.icon className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left text-foreground">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={() => navigate('/')}
          className="w-full mt-4 flex items-center justify-center gap-2 p-4 text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </motion.button>
      </main>
    </div>
  );
};
