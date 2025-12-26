"use client";

import { GoogleOAuthProvider } from '@react-oauth/google'
import { AuthProvider } from './context/AuthContext'
import ClientProviders from './components/ClientProviders'

export function Providers({ children }: { children: React.ReactNode }) {
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthProvider>
        <ClientProviders>
          {children}
        </ClientProviders>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}