import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Truck, Clock, Route, Info, Shield, Percent } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CustomerFareEstimate: React.FC = () => {
  const navigate = useNavigate();

  const fareBreakdown = {
    baseFare: 99,
    distanceCharge: 150,
    convenienceFee: 25,
    gst: 24,
    discount: 50,
    total: 248,
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground text-lg">Fare Estimate</h1>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        {/* Route Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <div className="flex gap-3">
            <div className="flex flex-col items-center py-1">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-0.5 h-12 bg-border my-1" />
              <div className="w-3 h-3 rounded-full bg-accent" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">PICKUP</p>
                <p className="font-medium text-foreground">42 Sunrise Avenue, Koramangala</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">DROP</p>
                <p className="font-medium text-foreground">WeWork Galaxy, Whitefield</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Route className="w-4 h-4" />
              <span>12.5 km</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>~35 min</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="w-4 h-4" />
              <span>Mini Truck</span>
            </div>
          </div>
        </motion.div>

        {/* Fare Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <h3 className="font-semibold text-foreground mb-4">Fare Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Base Fare</span>
              <span className="text-foreground">₹{fareBreakdown.baseFare}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Distance Charge (12.5 km)</span>
              <span className="text-foreground">₹{fareBreakdown.distanceCharge}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Convenience Fee</span>
              <span className="text-foreground">₹{fareBreakdown.convenienceFee}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">GST (9%)</span>
              <span className="text-foreground">₹{fareBreakdown.gst}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-success">
              <div className="flex items-center gap-1.5">
                <Percent className="w-4 h-4" />
                <span>First Ride Discount</span>
              </div>
              <span>-₹{fareBreakdown.discount}</span>
            </div>
            <div className="border-t border-border pt-3 flex items-center justify-between">
              <span className="font-semibold text-foreground">Total Amount</span>
              <span className="text-xl font-bold text-primary">₹{fareBreakdown.total}</span>
            </div>
          </div>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="bg-primary-light rounded-xl p-3 flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-primary">Damage Protection Included</p>
              <p className="text-xs text-primary/70">Goods up to ₹10,000 are covered</p>
            </div>
          </div>
          <div className="bg-accent-light rounded-xl p-3 flex items-start gap-3">
            <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-accent">Final fare may vary based on waiting time & route changes</p>
          </div>
        </motion.div>
      </main>

      {/* Confirm Button */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-inset">
        <div className="flex items-center justify-between mb-3">
          <span className="text-muted-foreground">Total Payable</span>
          <span className="text-2xl font-bold text-foreground">₹{fareBreakdown.total}</span>
        </div>
        <Button
          onClick={() => navigate('/customer/booking-confirm')}
          className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
        >
          Confirm Booking
        </Button>
      </footer>
    </div>
  );
};
