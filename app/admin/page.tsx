'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { formatPrice } from '@/lib/utils';
import LoadingSpinner from '@/components/LoadingSpinner';

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        axios.get('/api/orders'),
        axios.get('/api/products'),
      ]);

      const orders = ordersRes.data;
      const products = productsRes.data;

      setStats({
        totalOrders: orders.length,
        totalRevenue: orders.reduce((sum: number, order: any) => sum + order.total, 0),
        totalProducts: products.length,
        totalUsers: new Set(orders.map((order: any) => order.userId)).size,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
          <p className="text-3xl font-bold text-primary-600 mt-2">
            {formatPrice(stats.totalRevenue)}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats.totalOrders}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Products</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Customers</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats.totalUsers}
          </p>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="space-y-4">
          <a
            href="/admin/products"
            className="block p-4 border rounded-md hover:bg-gray-50"
          >
            <h3 className="font-semibold">Manage Products</h3>
            <p className="text-sm text-gray-600">
              Add, edit, or delete products from your store
            </p>
          </a>
          <a
            href="/admin/orders"
            className="block p-4 border rounded-md hover:bg-gray-50"
          >
            <h3 className="font-semibold">Manage Orders</h3>
            <p className="text-sm text-gray-600">
              View and update order statuses
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
