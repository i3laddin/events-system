'use client';

import { useHydratedDate } from '@/hooks/useHydratedDate';

export function FormattedDate({ date }: { date: string }) {
  const formatted = useHydratedDate(date, "EEEE, MMMM d, yyyy 'at' hh:mm a")

  return <p>{formatted}</p>;
}
