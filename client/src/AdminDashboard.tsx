import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface DashboardData {
  users: {
    total_users: number;
    active_users: number;
  };
  revenue: {
    mrr: number;
  };
  funnel: {
    visits: number;
    upgrade_clicks: number;
    purchases: number;
    conversion_rate: number;
  };
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await axios.get('http://localhost:5174/api/v1/admin/dashboard');
      setData(res.data);
    } catch (error) {
      console.error('Failed to load dashboard', error);
    }
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>📊 Admin Dashboard</h1>

      <h2>Users</h2>
      <p>Total Users: {data.users.total_users}</p>
      <p>Active Users: {data.users.active_users}</p>

      <h2>Revenue</h2>
      <p>MRR: ₦{data.revenue.mrr}</p>

      <h2>Conversion Funnel</h2>
      <p>Visits: {data.funnel.visits}</p>
      <p>Upgrade Clicks: {data.funnel.upgrade_clicks}</p>
      <p>Purchases: {data.funnel.purchases}</p>
      <p>Conversion Rate: {(data.funnel.conversion_rate * 100).toFixed(2)}%</p>
    </div>
  );
}