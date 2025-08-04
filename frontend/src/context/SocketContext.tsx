'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { initSocket } from '@/lib/socket';
import type { Socket } from 'socket.io-client';
import { useAuth } from '@/context/AuthContext';
const SocketContext = createContext<Socket | null>(null);

export const useSocket = () => useContext(SocketContext);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socketInstance, setSocketInstance] = useState<Socket | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) return;

    const socket = initSocket();
    setSocketInstance(socket);

    socket.onAny((event, ...args) => {
      console.log('[Socket] 🔁 Incoming event:', event, args);
    });

    return () => {
      socket.disconnect();
      setSocketInstance(null);
    };
  }, [isAuthenticated]); 

  return <SocketContext.Provider value={socketInstance}>{children}</SocketContext.Provider>;
}
