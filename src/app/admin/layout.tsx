
import { AuthProvider } from '@/hooks/use-auth.tsx';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
