"use client";

import React from "react";
import { ThemeProvider } from "styled-components";
import { theme, GlobalStyles } from "@/components/ui/theme";
import { AuthProvider } from "../../context/AuthContext";
import { SocketProvider } from "@/context/SocketContext";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
       <AuthProvider>
        <SocketProvider>
      <GlobalStyles />
      {children}
      </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
