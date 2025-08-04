'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createEvent } from '@/lib/events';

export function useCreateEventForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [maxAttendees, setMaxAttendees] = useState<number>(0);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const values = { title, description, date, location, maxAttendees };

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!date) newErrors.date = 'Date is required';
    if (!location.trim()) newErrors.location = 'Location is required';
    if (maxAttendees < 1) newErrors.maxAttendees = 'Max attendees must be at least 1';
    if (date && new Date(date) <= new Date()) {
      newErrors.date = 'Event date must be in the future';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [title, description, date, location, maxAttendees]);

  const handleTitleChange = useCallback((value: string) => setTitle(value), []);
  const handleDescriptionChange = useCallback((value: string) => setDescription(value), []);
  const handleDateChange = useCallback((value: string) => setDate(value), []);
  const handleLocationChange = useCallback((value: string) => setLocation(value), []);
  const handleMaxAttendeesChange = useCallback((value: string) => {
    setMaxAttendees(value === "" ? 0 : Number(value));
  }, []);
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError([]);
    if (!validate()) return;
    setLoading(true);
    try {
      await createEvent({
        title,
        description,
        date: new Date(date).toISOString(),
        location,
        maxAttendees
      });
      router.push('/my-events');
    } catch (err: any) {
      setError(err?.response?.data?.message as string[]);
    } finally {
      setLoading(false);
    }
  }, [title, description, date, location, maxAttendees, validate, router]);

  return {
    values,
    errors,
    error,
    loading,
    handleTitleChange,
    handleDescriptionChange,
    handleDateChange,
    handleLocationChange,
    handleMaxAttendeesChange,
    handleSubmit,
  };
}