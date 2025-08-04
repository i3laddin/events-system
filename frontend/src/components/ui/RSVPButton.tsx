'use client';

import { useState } from 'react';
import { rsvpToEvent, cancelRSVP } from '@/lib/events';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from './Button';
import styled from 'styled-components';

type Props = {
  eventId: string;
  alreadyRSVPed: boolean;
};

const RSVPButtonWrapper = styled.div`
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const FullWidthButton = styled(Button)`
  width: 100%;
`;

export function EventRSVP({ eventId, alreadyRSVPed }: Props) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [rsvped, setRsvped] = useState(alreadyRSVPed);
  const [loading, setLoading] = useState(false);

  const toggleRSVP = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      if (rsvped) {
        await cancelRSVP(eventId);
        setRsvped(false);
      } else {
        await rsvpToEvent(eventId);
        setRsvped(true);
      }
    } catch (e) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <RSVPButtonWrapper>
      <FullWidthButton
        variant={rsvped ? 'outline' : 'primary'}
        size="md"
        onClick={toggleRSVP}
        disabled={loading}
        aria-label={rsvped ? 'Cancel RSVP for event' : 'RSVP to event'}
        aria-pressed={rsvped}
      >
        {loading ? 'Loading...' : rsvped ? 'Cancel RSVP' : 'RSVP to this Event'}
      </FullWidthButton>
    </RSVPButtonWrapper>
  );
}