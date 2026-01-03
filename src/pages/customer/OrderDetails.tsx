import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Star, Phone, FileText, RotateCcw, HelpCircle } from 'lucide-react';
import { orderHistory, mockDriver } from '@/lib/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/button';

export const CustomerOrderDetails: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  
  const order = orderHistory.find((o) => o.id === orderId) || orderHistory[0];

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
            <h1 className="font-semibold text-foreground text-lg">Order Details</h1>
            <p className="text-sm text-muted-foreground">{order.id}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">
        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <div className="flex items-center justify-between mb-4">
            <StatusBadge status={order.status as any} />
            <span className="text-sm text-muted-foreground">{order.date}</span>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col items-center py-1">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-0.5 h-10 bg-border my-1" />
              <div className="w-3 h-3 rounded-full bg-accent" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">PICKUP</p>
                <p className="text-sm font-medium text-foreground">{order.pickup}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">DROP</p>
                <p className="text-sm font-medium text-foreground">{order.drop}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Driver Info */}
        {order.driver && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
          >
            <h3 className="font-semibold text-foreground mb-3">Driver Details</h3>
            <div className="flex items-center gap-4">
              <img
                src={order.driver.photo}
                alt={order.driver.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{order.driver.name}</h4>
                <p className="text-sm text-muted-foreground">{order.driver.vehicleNumber}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="text-sm text-foreground">{order.driver.rating}</span>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Payment Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4"
        >
          <h3 className="font-semibold text-foreground mb-3">Payment Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Vehicle Type</span>
              <span className="text-foreground">{order.vehicleType}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="text-foreground">Cash</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="font-semibold text-foreground">Total Paid</span>
              <span className="font-bold text-primary">₹{order.amount}</span>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-3"
        >
          <button
            onClick={() => navigate(`/customer/invoice/${order.id}`)}
            className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2 hover:border-primary/30 transition-colors"
          >
            <FileText className="w-6 h-6 text-primary" />
            <span className="text-xs text-foreground">Invoice</span>
          </button>
          <button
            onClick={() => navigate('/customer/vehicle-select')}
            className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2 hover:border-primary/30 transition-colors"
          >
            <RotateCcw className="w-6 h-6 text-primary" />
            <span className="text-xs text-foreground">Rebook</span>
          </button>
          <button
            onClick={() => navigate('/customer/support')}
            className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2 hover:border-primary/30 transition-colors"
          >
            <HelpCircle className="w-6 h-6 text-primary" />
            <span className="text-xs text-foreground">Help</span>
          </button>
        </motion.div>
      </main>

      {/* Rate Button */}
      {order.status === 'delivered' && (
        <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-inset">
          <Button
            onClick={() => navigate('/customer/feedback')}
            className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Rate this Trip
          </Button>
        </footer>
      )}
    </div>
  );
};
