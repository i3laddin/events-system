export type Event = {
    _id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    rsvpCount: number;
    maxAttendees: number;
    alreadyRSVPed: boolean;
    createdAt: string;
  };