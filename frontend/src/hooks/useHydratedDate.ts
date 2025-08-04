'use client';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

export function useHydratedDate(date: string, formatString: string) {
  const [isHydrated, setIsHydrated] = useState(false);
  
  useEffect(() => {
    setIsHydrated(true);
  }, []);
  
  if (!isHydrated) {
    return new Date(date).toISOString().split('T')[0];
  }
  
  return format(new Date(date), formatString);
}