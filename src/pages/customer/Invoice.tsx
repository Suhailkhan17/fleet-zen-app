import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CustomerInvoice: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="font-semibold text-foreground text-lg">Invoice</h1>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Share2 className="w-5 h-5 text-foreground" />
            </button>
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Printer className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl shadow-card border border-border overflow-hidden"
        >
          {/* Invoice Header */}
          <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">SwiftMove</h2>
                <p className="text-sm opacity-80">On-Demand Logistics</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80">Invoice #</p>
                <p className="font-bold">{orderId || 'ORD001'}</p>
              </div>
            </div>
            <div className="text-sm opacity-80">
              <p>Date: January 15, 2024</p>
              <p>Time: 10:30 AM</p>
            </div>
          </div>

          {/* Invoice Body */}
          <div className="p-6">
            {/* Customer Details */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">BILLED TO</h3>
              <p className="font-semibold text-foreground">Priya Sharma</p>
              <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              <p className="text-sm text-muted-foreground">priya.sharma@email.com</p>
            </div>

            {/* Trip Details */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">TRIP DETAILS</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pickup</span>
                  <span className="text-foreground text-right">42 Sunrise Avenue, Koramangala</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Drop</span>
                  <span className="text-foreground text-right">WeWork Galaxy, Whitefield</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Distance</span>
                  <span className="text-foreground">12.5 km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle</span>
                  <span className="text-foreground">Mini Truck</span>
                </div>
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">FARE BREAKDOWN</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Fare</span>
                  <span className="text-foreground">₹99.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Distance Charge (12.5 km × ₹12)</span>
                  <span className="text-foreground">₹150.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Convenience Fee</span>
                  <span className="text-foreground">₹25.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">CGST (4.5%)</span>
                  <span className="text-foreground">₹12.33</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SGST (4.5%)</span>
                  <span className="text-foreground">₹12.33</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>First Ride Discount</span>
                  <span>-₹50.00</span>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center py-4 bg-muted -mx-6 px-6 rounded-xl">
              <span className="font-semibold text-foreground">Total Amount</span>
              <span className="text-2xl font-bold text-primary">₹248.66</span>
            </div>

            {/* Payment Info */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="text-foreground">Cash</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-muted-foreground">Payment Status</span>
                <span className="text-success font-medium">Paid</span>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Download Button */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-inset">
        <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download className="w-5 h-5 mr-2" />
          Download Invoice
        </Button>
      </footer>
    </div>
  );
};
