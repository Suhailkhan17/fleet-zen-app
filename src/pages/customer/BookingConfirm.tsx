import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, CreditCard, Wallet, Banknote, Package, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CustomerBookingConfirm: React.FC = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [notes, setNotes] = useState('');

  const paymentOptions = [
    { id: 'cash', label: 'Cash', icon: Banknote },
    { id: 'wallet', label: 'Wallet', icon: Wallet, balance: '₹500' },
    { id: 'card', label: 'Card', icon: CreditCard },
  ];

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
          <h1 className="font-semibold text-foreground text-lg">Confirm Booking</h1>
        </div>
      </header>

      <main className="flex-1 p-4 pb-32 overflow-y-auto">
        {/* Booking Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
          
          <div className="flex gap-3 mb-4">
            <div className="flex flex-col items-center py-1">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-0.5 h-10 bg-border my-1" />
              <div className="w-3 h-3 rounded-full bg-accent" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">PICKUP</p>
                <p className="text-sm font-medium text-foreground">42 Sunrise Avenue, Koramangala</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">DROP</p>
                <p className="text-sm font-medium text-foreground">WeWork Galaxy, Whitefield</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 bg-muted rounded-xl">
            <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center text-2xl">
              🚐
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Mini Truck</p>
              <p className="text-sm text-muted-foreground">Up to 500kg • 30-45 min</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-foreground">₹248</p>
            </div>
          </div>
        </motion.div>

        {/* Goods Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Goods Details (Optional)</h3>
          </div>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <textarea
              placeholder="Describe your goods (e.g., Furniture, Electronics, Documents)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full h-24 pl-10 pr-4 pt-3 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border"
        >
          <h3 className="font-semibold text-foreground mb-4">Payment Method</h3>
          <div className="space-y-2">
            {paymentOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setPaymentMethod(option.id)}
                className={`w-full p-3 rounded-xl border-2 flex items-center gap-3 transition-all ${
                  paymentMethod === option.id
                    ? 'border-primary bg-primary-light'
                    : 'border-border bg-card hover:border-primary/30'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  paymentMethod === option.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  <option.icon className="w-5 h-5" />
                </div>
                <span className="flex-1 text-left font-medium text-foreground">{option.label}</span>
                {option.balance && (
                  <span className="text-sm text-muted-foreground">{option.balance}</span>
                )}
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === option.id ? 'border-primary' : 'border-muted-foreground'
                }`}>
                  {paymentMethod === option.id && (
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Confirm Button */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-inset">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl font-bold text-foreground">₹248</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>ETA: 30-45 min</span>
          </div>
        </div>
        <Button
          onClick={() => navigate('/customer/booking-success')}
          className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
        >
          Place Booking
        </Button>
      </footer>
    </div>
  );
};
