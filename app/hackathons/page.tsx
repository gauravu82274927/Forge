import type { Metadata } from 'next';
import { HackathonsHub } from '@/components/hackathons-hub';

export const metadata: Metadata = {
  title: 'Hackathons | Forge',
  description: 'Find students and teams building for the same hackathon.',
};

export default function HackathonsPage({ searchParams }: { searchParams: { event?: string; post?: string } }) {
  return <HackathonsHub key={JSON.stringify(searchParams)} initialEvent={searchParams.event} startPosting={searchParams.post === "1"} />;
}
