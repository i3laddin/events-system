import { useEffect } from 'react';
import { useSocket } from '@/context/SocketContext';
import type { Event } from '@/types/event';


type EventRSVP = { eventId: string; rsvpCount: number }

interface UseRealTimeEventsOptions {
  onEventCreated?: (event: Event) => void;
  onRSVPUpdated?: (event: EventRSVP) => void;
}

export function useRealTimeEvents({
  onEventCreated,
  onRSVPUpdated,
}: UseRealTimeEventsOptions) {
  const socket = useSocket();


  

  useEffect(() => {
    if (!socket) {
      console.log('[Socket Hook] Socket not ready yet.');
      return;
    }

    if (onEventCreated) {
      socket.on('event:created', (event: Event) => {
        onEventCreated(event);
      });
    }

    if (onRSVPUpdated) {
      socket.on('event:rsvp-updated', (event: EventRSVP) => {
        onRSVPUpdated(event);
      });
    }

    return () => {

      if (onEventCreated) {
        socket.off('event:created', onEventCreated);
      }

      if (onRSVPUpdated) {
        socket.off('event:rsvp-updated', onRSVPUpdated);
      }
    };
  }, [socket, onEventCreated, onRSVPUpdated]);
}
