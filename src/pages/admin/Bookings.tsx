import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import { recentBookings } from '@/lib/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';

export const AdminBookings: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Booking Management</h1>
        </div>

        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input type="text" placeholder="Search bookings..." className="w-full h-12 pl-10 pr-4 bg-card rounded-xl border border-border text-foreground" />
          </div>
          <button className="h-12 px-4 bg-card border border-border rounded-xl flex items-center gap-2 text-foreground">
            <Filter className="w-5 h-5" /> Filter
          </button>
        </div>

        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Booking ID</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Route</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Time</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Amount</th>
              </tr>
            </thead>
            <tbody>
              {[...recentBookings, ...recentBookings].map((booking, i) => (
                <tr key={`${booking.id}-${i}`} className="border-b border-border hover:bg-muted/50 cursor-pointer">
                  <td className="px-4 py-4 text-sm font-medium text-foreground">{booking.id}</td>
                  <td className="px-4 py-4 text-sm text-foreground">{booking.customer}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{booking.pickup} → {booking.drop}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{booking.time}</td>
                  <td className="px-4 py-4"><StatusBadge status={booking.status as any} /></td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">₹{booking.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
