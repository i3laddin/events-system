'use client';

import { Card } from '@/components/ui/Card';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Flex } from '@/components/ui/Container';
import { StyledLink } from '@/components/ui/Link';
import { Event } from '@/types/event';
import { FormattedDate } from '../ui/FormattedDate';

export function EventCard({ event, showCreatedAt = false }: { event: Event; showCreatedAt?: boolean }) {
  return (
    <Card role="listitem">
      <StyledLink href={`/events/${event._id}`} aria-label={`View details for ${event.title}`}>
        <Heading $size="md" style={{ marginBottom: '8px' }}>{event.title}</Heading>
       
        <FormattedDate date={event.date} />

        <Text style={{ marginBottom: '16px' }}>
          {event.description.length > 120 ? event.description.slice(0, 120) + '…' : event.description}
        </Text>
        <Flex $justify="space-between" $align="center" style={{ marginBottom: '12px' }}>
          <Text $size="sm">📍 {event.location}</Text>
          <Text $size="sm">👥 {event.rsvpCount}/{event.maxAttendees}</Text>
        </Flex>
        {showCreatedAt && (
          <Text $size="xs" style={{ opacity: 0.6 }}>
            Created: <FormattedDate date={event.createdAt} />
          </Text>
        )}
      </StyledLink>
    </Card>
  );
}