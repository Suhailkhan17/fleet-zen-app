import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MessageSquare } from 'lucide-react';
import { mockDriver } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

export const CustomerFeedback: React.FC = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  return (
    <div className="min-h-screen bg-background flex flex-col p-6">
      <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center mb-8">
        <ArrowLeft className="w-5 h-5 text-foreground" />
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1">
        <div className="text-center mb-8">
          <img src={mockDriver.photo} alt={mockDriver.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
          <h2 className="text-xl font-bold text-foreground">{mockDriver.name}</h2>
          <p className="text-muted-foreground">How was your trip?</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => setRating(star)} className="p-2">
              <Star className={`w-10 h-10 transition-colors ${star <= rating ? 'text-accent fill-accent' : 'text-muted-foreground'}`} />
            </button>
          ))}
        </div>

        <div className="relative mb-6">
          <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <textarea
            placeholder="Share your experience..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full h-32 pl-12 pr-4 pt-4 bg-card rounded-xl border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
          />
        </div>

        <Button onClick={() => navigate('/customer/home')} disabled={rating === 0} className="w-full h-14 rounded-xl bg-primary text-primary-foreground shadow-glow">
          Submit Feedback
        </Button>
      </motion.div>
    </div>
  );
};
