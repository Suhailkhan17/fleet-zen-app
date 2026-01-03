import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Phone, Mail, ChevronRight } from 'lucide-react';
import { helpTopics } from '@/lib/mockData';

export const CustomerSupport: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground text-lg">Help & Support</h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-4 shadow-card border border-border mb-4">
          <h3 className="font-semibold text-foreground mb-3">Quick Help</h3>
          <div className="grid grid-cols-2 gap-3">
            {helpTopics.map((topic) => (
              <button key={topic.id} className="p-4 bg-muted rounded-xl text-left hover:bg-primary-light transition-colors">
                <span className="text-2xl mb-2 block">{topic.icon}</span>
                <span className="text-sm font-medium text-foreground">{topic.title}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <h3 className="font-semibold text-foreground mb-3">Contact Us</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 bg-muted rounded-xl">
              <Phone className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left text-foreground">Call Support</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 bg-muted rounded-xl">
              <MessageCircle className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left text-foreground">Chat with us</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 bg-muted rounded-xl">
              <Mail className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left text-foreground">Email Support</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
