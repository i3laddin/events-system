import { getMyEvents } from '@/lib/events';
import { Event } from '@/types/event';
import { Container, Flex } from '@/components/ui/Container';
import { Text } from '@/components/ui/Text';
import { EventsList } from '@/components/events/EventsList';
import { Heading } from '@/components/ui/Heading';

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function MyEventsPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const page = Number(resolvedParams.page) || 1;
  const limit = 5;

  try {
    const { data: events, total } = await getMyEvents<{ data: Event[]; total: number }>(page, limit);
    const totalPages = Math.ceil(total / limit);

    return (
      <Container aria-labelledby="my-events-heading">
        <Flex $justify="space-between" $align="center" style={{ marginBottom: '24px' }}>
          <Heading id="my-events-heading" $size="lg">My Events</Heading>
          <Text>{total} Events</Text>
        </Flex>
  
        <EventsList events={events} totalPages={totalPages} currentPage={page} />
      </Container>
    );
  } catch (err: any) {
    return (
      <Container aria-labelledby="my-events-heading">
        <Flex $justify="center" $align="center" style={{ minHeight: '200px' }}>
          <Text $size="lg" style={{ color: 'red' }}>
            Failed to load your events. Please try again later.
          </Text>
        </Flex>
      </Container>
    );
  }
}