import { notFound } from 'next/navigation';
import { getEventById } from '@/lib/events';
import { EventDetailCard } from '@/components/events/EventDetailCard';
import { Event } from '@/types/event';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EventDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  
  const event = await getEventById<Event>(resolvedParams.id);

  if (!event) return notFound();

  return <EventDetailCard event={event} />;
}
