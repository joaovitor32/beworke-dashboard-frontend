import { AuthTemplate } from '@/templates/auth';

export default function PublicAuthLayout({ children }: { children: React.ReactNode }) {
  return <AuthTemplate>{children}</AuthTemplate>;
}
