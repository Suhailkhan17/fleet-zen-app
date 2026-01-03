import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, UserCheck, UserX } from 'lucide-react';
import { allDrivers, pendingDrivers } from '@/lib/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';

export const AdminDrivers: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Driver Management</h1>
        </div>

        <div className="bg-accent-light rounded-2xl p-4 mb-6">
          <h3 className="font-semibold text-foreground mb-3">Pending Approvals ({pendingDrivers.length})</h3>
          <div className="space-y-2">
            {pendingDrivers.map((driver) => (
              <div key={driver.id} className="bg-card rounded-xl p-4 flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-medium text-foreground">{driver.name}</p>
                  <p className="text-sm text-muted-foreground">{driver.vehicle} • Applied: {driver.appliedDate}</p>
                </div>
                <button className="px-4 py-2 bg-success text-success-foreground rounded-lg text-sm font-medium flex items-center gap-1">
                  <UserCheck className="w-4 h-4" /> Approve
                </button>
                <button className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg text-sm font-medium flex items-center gap-1">
                  <UserX className="w-4 h-4" /> Reject
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">All Drivers</h3>
          </div>
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Driver</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Vehicle</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Rating</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Trips</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {allDrivers.map((driver) => (
                <tr key={driver.id} className="border-b border-border hover:bg-muted/50">
                  <td className="px-4 py-4">
                    <p className="font-medium text-foreground">{driver.name}</p>
                    <p className="text-sm text-muted-foreground">{driver.phone}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-foreground">{driver.vehicle}</td>
                  <td className="px-4 py-4"><StatusBadge status={driver.status as any} /></td>
                  <td className="px-4 py-4 text-sm text-foreground">⭐ {driver.rating}</td>
                  <td className="px-4 py-4 text-sm text-foreground">{driver.trips}</td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">₹{driver.earnings.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
