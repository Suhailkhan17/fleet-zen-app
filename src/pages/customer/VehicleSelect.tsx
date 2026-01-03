import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Zap, Clock } from 'lucide-react';
import { vehicleTypes } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

export const CustomerVehicleSelect: React.FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);

  const handleContinue = () => {
    if (selected) {
      navigate('/customer/fare-estimate');
    }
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
          <div>
            <h1 className="font-semibold text-foreground text-lg">Select Vehicle</h1>
            <p className="text-sm text-muted-foreground">Choose based on your cargo</p>
          </div>
        </div>
      </header>

      {/* Route Summary */}
      <div className="bg-primary-light px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <div className="w-0.5 h-6 bg-primary/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-foreground">Koramangala, Bangalore</p>
            <p className="text-sm text-foreground mt-4">Whitefield, Bangalore</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-primary/20">
          <div className="flex items-center gap-1.5 text-sm text-primary">
            <Zap className="w-4 h-4" />
            <span>12.5 km</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-primary">
            <Clock className="w-4 h-4" />
            <span>~35 min</span>
          </div>
        </div>
      </div>

      {/* Vehicle Options */}
      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        <div className="space-y-3">
          {vehicleTypes.map((vehicle, index) => (
            <motion.button
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelected(vehicle.id)}
              className={`w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
                selected === vehicle.id
                  ? 'border-primary bg-primary-light shadow-glow'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center text-3xl">
                  {vehicle.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">{vehicle.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">
                        ₹{vehicle.basePrice + vehicle.perKm * 12}
                      </span>
                      {selected === vehicle.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{vehicle.description}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                      {vehicle.capacity}
                    </span>
                    <span className="text-xs text-muted-foreground">{vehicle.eta}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </main>

      {/* Continue Button */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-inset">
        <Button
          onClick={handleContinue}
          disabled={!selected}
          className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Fare Estimate
        </Button>
      </footer>
    </div>
  );
};
