import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const CustomerProfileSetup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleComplete = () => {
    navigate('/customer/home');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-6">
      <button
        onClick={() => navigate(-1)}
        className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center mb-8"
      >
        <ArrowLeft className="w-5 h-5 text-foreground" />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1"
      >
        <h1 className="text-2xl font-bold text-foreground mb-2">Complete Profile</h1>
        <p className="text-muted-foreground mb-8">
          Tell us a bit about yourself
        </p>

        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary-light flex items-center justify-center">
              <User className="w-12 h-12 text-primary" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-12 h-14 text-lg rounded-xl bg-card border-border focus:border-primary"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email Address (Optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12 h-14 text-lg rounded-xl bg-card border-border focus:border-primary"
            />
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        <Button
          onClick={handleComplete}
          disabled={!name}
          className="w-full h-14 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
        >
          Complete Setup
        </Button>
        <Button
          variant="ghost"
          onClick={() => navigate('/customer/home')}
          className="w-full h-14 text-lg rounded-xl text-muted-foreground"
        >
          Skip for now
        </Button>
      </div>
    </div>
  );
};
