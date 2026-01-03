import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Clock, ChevronRight } from 'lucide-react';
import { orderHistory } from '@/lib/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';

export const CustomerHistory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/customer/home')}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground text-lg">Order History</h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="space-y-3">
          {orderHistory.map((order, index) => (
            <motion.button
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(`/customer/order/${order.id}`)}
              className="w-full bg-card rounded-2xl p-4 shadow-card border border-border text-left hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                  <Package className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-foreground">{order.id}</h4>
                    <StatusBadge status={order.status as any} />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {order.pickup} → {order.drop}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{order.date}</span>
                      <span>•</span>
                      <span>{order.vehicleType}</span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {order.amount > 0 ? `₹${order.amount}` : '-'}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </motion.button>
          ))}
        </div>
      </main>
    </div>
  );
};
