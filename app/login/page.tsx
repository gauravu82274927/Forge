import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';

export const metadata: Metadata = {
  title: 'Sign In',
};

export default function LoginPage({ searchParams }: { searchParams: { intent?: string } }) {
  return <AuthForm eventIntent={searchParams.intent === "event"} mode="login" />;
}
