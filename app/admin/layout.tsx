'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    } else if (status === 'authenticated' && session?.user.role !== 'ADMIN') {
      router.push('/');
    }
  }, [status, session, router]);

  if (status === 'loading') {
    return <div className="flex justify-center py-16">Loading...</div>;
  }

  if (!session || session.user.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
          <div className="flex space-x-4">
            <Link
              href="/admin"
              className="px-4 py-2 bg-white rounded-md shadow hover:bg-gray-50"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/products"
              className="px-4 py-2 bg-white rounded-md shadow hover:bg-gray-50"
            >
              Products
            </Link>
            <Link
              href="/admin/orders"
              className="px-4 py-2 bg-white rounded-md shadow hover:bg-gray-50"
            >
              Orders
            </Link>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
