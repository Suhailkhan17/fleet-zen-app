import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppSelector } from '@/components/AppSelector';

const Index = () => {
  const navigate = useNavigate();

  const handleAppSelect = (app: 'customer' | 'driver' | 'admin') => {
    switch (app) {
      case 'customer':
        navigate('/customer');
        break;
      case 'driver':
        navigate('/driver');
        break;
      case 'admin':
        navigate('/admin');
        break;
    }
  };

  return <AppSelector onSelect={handleAppSelect} />;
};

export default Index;
