import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { allCustomers } from '@/lib/mockData';

export const AdminCustomers: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Customer Management</h1>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input type="text" placeholder="Search customers..." className="w-full h-12 pl-10 pr-4 bg-card rounded-xl border border-border text-foreground" />
        </div>

        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Phone</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Orders</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Total Spent</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Joined</th>
              </tr>
            </thead>
            <tbody>
              {allCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-border hover:bg-muted/50">
                  <td className="px-4 py-4 font-medium text-foreground">{customer.name}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{customer.phone}</td>
                  <td className="px-4 py-4 text-sm text-foreground">{customer.orders}</td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">₹{customer.totalSpent.toLocaleString()}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{customer.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
