import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from 'styled-components';
import { CreateEventForm } from '../CreateEventForm';
import * as eventsLib from '@/lib/events';
import { useRouter } from 'next/navigation';
import { theme } from '@/components/ui/theme';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@/lib/events.ts', () => ({
  createEvent: jest.fn(),
}));

describe('CreateEventForm', () => {
  const mockPush = jest.fn();
  const mockCreateEvent = eventsLib.createEvent as jest.Mock;


  const renderWithTheme = (ui: React.ReactElement) => {
    return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
  };

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    mockCreateEvent.mockReset();
    mockPush.mockReset();
  });

  it('renders form fields correctly', () => {
    renderWithTheme(<CreateEventForm />);;

    expect(screen.getByLabelText('Event Title')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByLabelText('Date & Time')).toBeInTheDocument();
    expect(screen.getByLabelText('Max Attendees')).toBeInTheDocument();
    expect(screen.getByLabelText('Location')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create Event' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  it('displays validation errors when submitting empty form', async () => {
    renderWithTheme(<CreateEventForm />);

    const submitButton = screen.getByRole('button', { name: 'Create Event' });
    await userEvent.click(submitButton);

    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(screen.getByText('Description is required')).toBeInTheDocument();
    expect(screen.getByText('Date is required')).toBeInTheDocument();
    expect(screen.getByText('Location is required')).toBeInTheDocument();
    expect(mockCreateEvent).not.toHaveBeenCalled();
  });



  it('displays error for past date', async () => {
    renderWithTheme(<CreateEventForm />);

    await userEvent.type(screen.getByLabelText('Event Title'), 'Test Event');
    await userEvent.type(screen.getByLabelText('Description'), 'Test Description');
    await userEvent.type(screen.getByLabelText('Date & Time'), '2023-01-01T10:00');
    await userEvent.type(screen.getByLabelText('Location'), 'Test Location');
    await userEvent.type(screen.getByLabelText('Max Attendees'), '50');

    const submitButton = screen.getByRole('button', { name: 'Create Event' });
    await userEvent.click(submitButton);

    expect(screen.getByText('Event date must be in the future')).toBeInTheDocument();
    expect(mockCreateEvent).not.toHaveBeenCalled();
  });


  it('displays error for invalid max attendees', async () => {
    renderWithTheme(<CreateEventForm />);

    await userEvent.type(screen.getByLabelText('Event Title'), 'Test Event');
    await userEvent.type(screen.getByLabelText('Description'), 'Test Description');
    await userEvent.type(screen.getByLabelText('Date & Time'), '2026-01-01T10:00');
    await userEvent.type(screen.getByLabelText('Location'), 'Test Location');
    await userEvent.type(screen.getByLabelText('Max Attendees'), '0');

    const submitButton = screen.getByRole('button', { name: 'Create Event' });
    await userEvent.click(submitButton);

    expect(screen.getByText('Max attendees must be at least 1')).toBeInTheDocument();
    expect(mockCreateEvent).not.toHaveBeenCalled();
  });




it('submits form successfully and navigates', async () => {
  mockCreateEvent.mockResolvedValue(undefined);

  renderWithTheme(<CreateEventForm />);

  await userEvent.type(screen.getByLabelText('Event Title'), 'Test Event');
  await userEvent.type(screen.getByLabelText('Description'), 'Test Description');
  await userEvent.type(screen.getByLabelText('Date & Time'), '2026-01-01T10:00');
  await userEvent.type(screen.getByLabelText('Location'), 'Test Location');
  await userEvent.type(screen.getByLabelText('Max Attendees'), '50');

  const submitButton = screen.getByRole('button', { name: 'Create Event' });
  await userEvent.click(submitButton);

  await waitFor(() => {
    expect(mockCreateEvent).toHaveBeenCalledWith({
      title: 'Test Event',
      description: 'Test Description',
      date: expect.any(String),
      location: 'Test Location',
      maxAttendees: 50,
    });
    expect(mockPush).toHaveBeenCalledWith('/my-events');
  });

  expect(screen.getByRole('button', { name: 'Create Event' })).not.toBeDisabled();
});

});