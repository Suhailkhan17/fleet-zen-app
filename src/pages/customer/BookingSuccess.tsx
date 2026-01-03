import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Package, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CustomerBookingSuccess: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-navigate after 3 seconds
    const timer = setTimeout(() => {
      // Optional: auto-navigate to tracking
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 rounded-full bg-success-light flex items-center justify-center mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle2 className="w-14 h-14 text-success" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
        <p className="text-muted-foreground">Your booking has been placed successfully</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full bg-card rounded-2xl p-5 shadow-card border border-border mb-6"
      >
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
          <div>
            <p className="text-sm text-muted-foreground">Booking ID</p>
            <p className="font-bold text-foreground">#SM2401150001</p>
          </div>
          <div className="px-3 py-1.5 bg-primary-light rounded-full">
            <span className="text-sm font-medium text-primary">Finding Driver</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">PICKUP</p>
              <p className="text-sm font-medium text-foreground">42 Sunrise Avenue, Koramangala</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
              <Package className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">DROP</p>
              <p className="text-sm font-medium text-foreground">WeWork Galaxy, Whitefield</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Estimated: 30-45 min</span>
          </div>
          <p className="font-bold text-foreground">₹248</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full space-y-3"
      >
        <Button
          onClick={() => navigate('/customer/tracking')}
          className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
        >
          Track Order
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate('/customer/home')}
          className="w-full h-14 text-lg rounded-xl border-border text-foreground hover:bg-muted"
        >
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
};
