import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle, MapPin, Navigation, Star, Clock } from 'lucide-react';
import { mockDriver } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

export const CustomerTracking: React.FC = () => {
  const navigate = useNavigate();
  const [eta] = useState(12);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4 relative z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/customer/home')}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="font-semibold text-foreground text-lg">Live Tracking</h1>
            <p className="text-sm text-muted-foreground">Order #SM2401150001</p>
          </div>
        </div>
      </header>

      {/* Map Placeholder */}
      <div className="flex-1 relative bg-muted">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-primary/10">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse-ring">
                <Navigation className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Live map tracking</p>
            </div>
          </div>
        </div>

        {/* Route indicators */}
        <div className="absolute top-4 left-4 right-4">
          <div className="bg-card rounded-xl p-3 shadow-card border border-border flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-foreground">Driver is on the way</span>
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-1 text-primary">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-semibold">{eta} min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Driver Card */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="bg-card border-t border-border rounded-t-3xl p-4 shadow-xl"
      >
        <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
        
        <div className="flex items-center gap-4 mb-4">
          <img
            src={mockDriver.photo}
            alt={mockDriver.name}
            className="w-16 h-16 rounded-xl object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-lg">{mockDriver.name}</h3>
            <p className="text-sm text-muted-foreground">{mockDriver.vehicleNumber}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm font-medium text-foreground">{mockDriver.rating}</span>
              <span className="text-xs text-muted-foreground">• {mockDriver.totalTrips} trips</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </button>
            <button className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-accent" />
            </button>
          </div>
        </div>

        <div className="bg-muted rounded-xl p-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center text-xl">
              🚐
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{mockDriver.vehicleType}</p>
              <p className="text-sm text-muted-foreground">{mockDriver.vehicleNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Amount</p>
              <p className="font-bold text-foreground">₹248</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={() => navigate('/customer/order-status')}
            variant="outline"
            className="flex-1 h-12 rounded-xl border-border"
          >
            View Status
          </Button>
          <Button
            onClick={() => navigate('/customer/support')}
            className="flex-1 h-12 rounded-xl bg-primary text-primary-foreground"
          >
            Get Help
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
