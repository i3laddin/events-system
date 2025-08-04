import axios_api from './api';


export const getEvents = async <T>(page = 1, limit = 10): Promise<T> => {
  return axios_api.get('/events', {
    params: { page, limit },
  });
};

export const getMyEvents = async <T>(page = 1, limit = 10): Promise<T> => {
  return axios_api.get('/events/my', {
    params: { page, limit },
  });
};


export const getEventById = <T>(id: string) : Promise<T> => {
  return axios_api.get(`/events/${id}`);
};

export const rsvpToEvent = (eventId: string) => {
  return axios_api.post(`/events/${eventId}/rsvp`);
};

export const cancelRSVP = (eventId: string) => {
  return axios_api.delete(`/events/${eventId}/rsvp`);
};

export const createEvent = (eventData: any) => {
  return axios_api.post('/events', eventData);
};
