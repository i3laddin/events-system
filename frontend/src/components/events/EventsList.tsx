'use client';

import { Container, Flex, Grid } from '@/components/ui/Container';
import { Text } from '@/components/ui/Text';
import { Pagination } from '@/components/ui/Pagination';
import { EventCard } from './EventCard';
import { Event } from '@/types/event';
import { useEffect, useState } from 'react';
import { useRealTimeEvents } from '@/hooks/useRealTimeEvents';

export function EventsList({
  events,
  totalPages,
  currentPage,
  emptyState,
  showCreatedAt = false,
}: {
  events: Event[];
  totalPages: number;
  currentPage: number;
  emptyState?: React.ReactNode;
  showCreatedAt?: boolean;
}) {
  const [eventsIO, setEventsIO] = useState(events);

  useEffect(() => {
    setEventsIO(events);
  }, [events]);

  useRealTimeEvents({
    onEventCreated: (newEvent) => {
      setEventsIO((prev) => [newEvent, ...prev]);
    },
    onRSVPUpdated: (updatedEvent ) => {
      setEventsIO((prev) =>
        prev.map((e) => (e._id === updatedEvent.eventId ? {...e, rsvpCount: updatedEvent.rsvpCount} : e))
      );
    },
  });

  return (
    <Container aria-live="polite">
      {eventsIO?.length === 0 ? (
        emptyState || (
          <Flex $justify="center" $align="center" style={{ minHeight: '200px' }}>
            <Text $size="lg">No events found.</Text>
          </Flex>
        )
      ) : (
        <>
          <Grid
            $columns="repeat(auto-fit, minmax(300px, 1fr))"
            $gap="24px"
            role="list"
            aria-label="List of events"
          >
            {eventsIO.map((event) => (
              <EventCard key={event._id} event={event} showCreatedAt={showCreatedAt} />
            ))}
          </Grid>

          {totalPages > 1 && (
            <div style={{ marginTop: '32px' }}>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </div>
          )}
        </>
      )}
    </Container>
  );
}