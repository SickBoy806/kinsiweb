
'use client';

import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { AdminLayout } from './layout.client';

function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/admin/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    
    return <AdminLayout>{children}</AdminLayout>;
}


export default function Layout({
  children,
  params
}: {
  children: React.ReactNode,
  params:any
}) {
  const router = useRouter();
  const isLoginPage = router.pathname === '/admin/login';
  
  return <AuthProvider>
    {isLoginPage ? children : <ProtectedAdminLayout>{children}</ProtectedAdminLayout>}
  </AuthProvider>;
}
