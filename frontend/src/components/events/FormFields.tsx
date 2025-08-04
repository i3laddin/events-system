'use client';

import React, { memo } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormControl';
import { Flex } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { TextArea } from '@/components/ui/Textarea';


type FormButtonsProps = {
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  submitLabel: string;
  loadingLabel: string;
  showCancel?: boolean;
  cancelLabel?: string;
  onCancel?: () => void;
  children?: React.ReactNode;
};

export const TitleField = memo(({ 
  value, 
  error, 
  onChange 
}: { 
  value: string; 
  error?: string; 
  onChange: (value: string) => void; 
}) => (
  <FormField label="Event Title" htmlFor="title" error={error}>
    <Input
      id="title"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter event title"
    />
  </FormField>
));

export const DescriptionField = memo(({ 
  value, 
  error, 
  onChange 
}: { 
  value: string; 
  error?: string; 
  onChange: (value: string) => void; 
}) => (
  <FormField label="Description" htmlFor="description" error={error}>
    <TextArea
      id="description"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Describe your event"
      rows={4}
    />
  </FormField>
));

export const DateField = memo(({ 
  value, 
  error, 
  onChange 
}: { 
  value: string; 
  error?: string; 
  onChange: (value: string) => void; 
}) => (
  <FormField label="Date & Time" htmlFor="date" error={error}>
    <Input
      id="date"
      type="datetime-local"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </FormField>
));

export const MaxAttendeesField = memo(({ 
  value, 
  error, 
  onChange 
}: { 
  value: number; 
  error?: string; 
  onChange: (value: number) => void; 
}) => (
  <FormField label="Max Attendees" htmlFor="maxAttendees" error={error}>
    <Input
      id="maxAttendees"
      type="number"
      min={1}
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
    />
  </FormField>
));

export const LocationField = memo(({ 
  value, 
  error, 
  onChange 
}: { 
  value: string; 
  error?: string; 
  onChange: (value: string) => void; 
}) => (
  <FormField label="Location" htmlFor="location" error={error}>
    <Input
      id="location"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter event location"
    />
  </FormField>
));

export const ErrorMessage = memo(({ errors }: { errors: string[] }) => (
  <Card style={{ background: '#FEF2F2', borderColor: '#FECACA' }}>
    <Flex $direction="column" $gap="4px">
      {errors.map((err, index) => (
        <Text key={index} $variant="error">
          {err}
        </Text>
      ))}
    </Flex>
  </Card>
));


export const FormButtons = memo(
  ({
    loading,
    onSubmit,
    submitLabel,
    loadingLabel,
    showCancel = false,
    cancelLabel = 'Cancel',
    onCancel,
    children,
  }: FormButtonsProps) => (
      <Flex $direction="column" $gap="16px">
        <Flex $direction="row" $gap="16px">
          <Button type="submit" disabled={loading}>
            {loading ? loadingLabel : submitLabel}
          </Button>
          {showCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel || (() => history.back())}
            >
              {cancelLabel}
            </Button>
          )}
        </Flex>
        {children && children}
      </Flex>
  )
);
