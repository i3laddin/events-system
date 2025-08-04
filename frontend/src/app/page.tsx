import { getEvents } from '@/lib/events';
import { EventsList } from '@/components/events/EventsList';
import { Event } from '@/types/event';
import { Container, Flex } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const page = Number(resolvedParams.page) || 1;
  const limit = 5;

  try {
    const { data: events, total } = await getEvents<{ data: Event[]; total: number }>(page, limit);
    const totalPages = Math.ceil(total / limit);

    return (
      <Container aria-labelledby="upcoming-events-heading">
        <Flex $justify="space-between" $align="center" style={{ marginBottom: '24px' }}>
          <Heading id="upcoming-events-heading" $size="lg">Upcoming Events</Heading>
          <Text>{total} Events</Text>
        </Flex>

        <EventsList events={events} totalPages={totalPages} currentPage={page} />
      </Container>
    );
  } catch (error) {
    return (
      <Container aria-labelledby="upcoming-events-heading">
        <Heading id="upcoming-events-heading" $size="lg" style={{ marginBottom: '24px' }}>Upcoming Events</Heading>
        <Flex $justify="center" $align="center" style={{ minHeight: '200px' }}>
          <Text $size="lg">Failed to load events. Please try again later.</Text>
        </Flex>
      </Container>
    );
  }
}