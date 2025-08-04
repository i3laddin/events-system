'use client';

import { useCreateEventForm } from '@/hooks/useCreateEventForm';
import { ErrorMessage, FormButtons } from './FormFields';
import { FormWrapper } from '../ui/FormWrapper';
import { Field } from '../ui/FormControl';

export function CreateEventForm() {
  const { 
    values, 
    errors, 
    error, 
    loading, 
    handleTitleChange,
    handleDescriptionChange,
    handleDateChange,
    handleLocationChange,
    handleMaxAttendeesChange,
    handleSubmit 
  } = useCreateEventForm();

  return (
    <FormWrapper title="Create New Event" onSubmit={handleSubmit}>
      <Field
        id="title"
        label="Event Title"
        value={values.title}
        onChange={handleTitleChange}
        placeholder="Enter event title"
        error={errors.title}
      />

      <Field
        id="description"
        label="Description"
        multiline
        value={values.description}
        onChange={handleDescriptionChange}
        placeholder="Describe your event"
        error={errors.description}
      />

      <Field
        id="date"
        label="Date & Time"
        type="datetime-local"
        value={values.date}
        onChange={handleDateChange}
        error={errors.date}
      />

      <Field
        id="maxAttendees"
        label="Max Attendees"
        type="number"
        min={1}
        value={values.maxAttendees}
        onChange={handleMaxAttendeesChange}
        error={errors.maxAttendees}
      />

      <Field
        id="location"
        label="Location"
        value={values.location}
        onChange={handleLocationChange}
        placeholder="Enter event location"
        error={errors.location}
      />
      {error?.length ? <ErrorMessage errors={error} /> : null}

      <FormButtons
        loading={loading}
        onSubmit={handleSubmit}
        submitLabel="Create Event"
        loadingLabel="Creating Event..."
        showCancel
        aria-label="Create new event"
      />
    </FormWrapper>
  );
}