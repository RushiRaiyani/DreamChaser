import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Dashboard } from '../pages/Dashboard';
import { DashboardGuest } from '../pages/DashboardGuest';

export function ProtectedDashboard() {
  const { user, loading } = useAuth();
console.log('1')
  if (loading) {
    console.log('2')
    return <div className="py-20 text-center">Loading...</div>; // wait for auth check
  }
console.log('3')
  return user ? <Dashboard /> : <DashboardGuest />;
}
