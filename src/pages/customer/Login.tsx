import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Truck, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const CustomerLogin: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleContinue = () => {
    if (phone.length >= 10) {
      navigate('/customer/otp');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-gradient-to-br from-primary to-accent h-48 rounded-b-[3rem] flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center"
        >
          <Truck className="w-10 h-10 text-white" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex-1 px-6 pt-8"
      >
        <h1 className="text-2xl font-bold text-foreground mb-2">Welcome Back!</h1>
        <p className="text-muted-foreground mb-8">
          Enter your mobile number to continue
        </p>

        <div className="space-y-6">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-muted-foreground">
              <Phone className="w-5 h-5" />
              <span className="font-medium">+91</span>
              <div className="w-px h-6 bg-border" />
            </div>
            <Input
              type="tel"
              placeholder="Enter mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="pl-24 h-14 text-lg rounded-xl bg-card border-border focus:border-primary"
            />
          </div>

          <Button
            onClick={handleContinue}
            disabled={phone.length < 10}
            className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          By continuing, you agree to our{' '}
          <span className="text-primary font-medium">Terms of Service</span> and{' '}
          <span className="text-primary font-medium">Privacy Policy</span>
        </p>
      </motion.div>

      <div className="p-6 text-center">
        <p className="text-sm text-muted-foreground">
          New to SwiftMove?{' '}
          <button className="text-primary font-semibold" onClick={() => navigate('/customer/otp')}>
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
};
