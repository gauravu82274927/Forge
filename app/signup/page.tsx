import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';

export const metadata: Metadata = {
  title: 'Create Account',
};

export default function SignupPage({ searchParams }: { searchParams: { intent?: string } }) {
  return <AuthForm eventIntent={searchParams.intent === "event"} mode="signup" />;
}
