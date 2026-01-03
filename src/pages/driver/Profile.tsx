import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Truck, FileText, Star, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { driverStats, mockDriver } from '@/lib/mockData';

export const DriverProfile: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: 'Personal Details' },
    { icon: Truck, label: 'Vehicle Details' },
    { icon: FileText, label: 'Documents' },
    { icon: Settings, label: 'App Settings' },
    { icon: HelpCircle, label: 'Help & Support' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/driver/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground text-lg">Profile</h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="bg-card rounded-2xl p-5 shadow-card border border-border mb-4">
          <div className="flex items-center gap-4 mb-4">
            <img src={mockDriver.photo} alt={mockDriver.name} className="w-16 h-16 rounded-full object-cover" />
            <div>
              <h2 className="font-bold text-foreground text-lg">{mockDriver.name}</h2>
              <p className="text-sm text-muted-foreground">{mockDriver.vehicleNumber}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{driverStats.totalTrips}</p>
              <p className="text-xs text-muted-foreground">Trips</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-4 h-4 text-accent fill-accent" />
                <span className="text-lg font-bold text-foreground">{driverStats.rating}</span>
              </div>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{driverStats.acceptanceRate}%</p>
              <p className="text-xs text-muted-foreground">Acceptance</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button key={index} className="w-full flex items-center gap-3 p-4 border-b border-border last:border-b-0 hover:bg-muted transition-colors">
              <item.icon className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left text-foreground">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>

        <button onClick={() => navigate('/')} className="w-full mt-4 flex items-center justify-center gap-2 p-4 text-destructive hover:bg-destructive/10 rounded-xl transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </main>
    </div>
  );
};
