import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, MapPin, Truck, Package, Flag } from 'lucide-react';
import { tripStatuses } from '@/lib/mockData';

export const CustomerOrderStatus: React.FC = () => {
  const navigate = useNavigate();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'driver_assigned':
        return <Truck className="w-5 h-5" />;
      case 'on_way_pickup':
      case 'reached_pickup':
        return <MapPin className="w-5 h-5" />;
      case 'picked_up':
      case 'in_transit':
        return <Package className="w-5 h-5" />;
      case 'delivered':
        return <Flag className="w-5 h-5" />;
      default:
        return <Circle className="w-5 h-5" />;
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
            <h1 className="font-semibold text-foreground text-lg">Order Status</h1>
            <p className="text-sm text-muted-foreground">#SM2401150001</p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-card border border-border"
        >
          <h3 className="font-semibold text-foreground mb-6">Order Timeline</h3>
          
          <div className="space-y-0">
            {tripStatuses.map((step, index) => {
              const isLast = index === tripStatuses.length - 1;
              const isCurrent = step.completed && !tripStatuses[index + 1]?.completed;
              
              return (
                <motion.div
                  key={step.status}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        step.completed
                          ? isCurrent
                            ? 'bg-primary text-primary-foreground shadow-glow animate-pulse-ring'
                            : 'bg-success text-success-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {getStatusIcon(step.status)}
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-12 transition-all ${
                          step.completed ? 'bg-success' : 'bg-border'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`font-medium ${
                          step.completed ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        {step.label}
                      </h4>
                      {step.time && (
                        <span className="text-sm text-muted-foreground">{step.time}</span>
                      )}
                    </div>
                    {isCurrent && (
                      <p className="text-sm text-primary mt-1">In Progress...</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </main>
    </div>
  );
};
