'use client';

import { Container, Flex, Stack } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { EventRSVP } from '@/components/ui/RSVPButton';
import { Event } from '@/types/event';
import { FormattedDate } from '../ui/FormattedDate';
import { useEffect, useState } from 'react';
import { useRealTimeEvents } from '@/hooks/useRealTimeEvents';

export function EventDetailCard({ event }: { event: Event }) {
  const [RSVPCount, setRSVPCount] = useState(event.rsvpCount)

  useEffect(() => {
    setRSVPCount(event?.rsvpCount);
  }, [event]);

  useRealTimeEvents({
    onRSVPUpdated: (updatedEvent) => {
      setRSVPCount(updatedEvent.rsvpCount);
    },
  });

  return (
    <Container>
      <Card>
        <Stack>
          <Flex $justify="space-between" $align="flex-start">
            <Stack>
              <Heading $size="lg">{event.title}</Heading>
              <FormattedDate date={event.date} />
            </Stack>
            <Flex $align="flex-end">
              <Text $size="lg" $weight="bold">{RSVPCount}</Text>
              <Text $size="sm">RSVPs of {event.maxAttendees}</Text>
            </Flex>
          </Flex>

          <Stack>
            <Heading $size="md">About this event</Heading>
            <Text>{event.description}</Text>
          </Stack>

          <Flex $align="center">
            <Text>{event.location}</Text>
          </Flex>

          <EventRSVP eventId={event._id} alreadyRSVPed={event.alreadyRSVPed} />
        </Stack>
      </Card>
    </Container>
  );
}
