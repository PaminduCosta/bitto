'use client'

import { GoogleOAuthProvider } from '@react-oauth/google'
import { CartProvider } from '../context/CartContext'
import { LanguageProvider } from '../context/LanguageContext'
import '../i18n/config' // Initialize i18n

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
      <LanguageProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </LanguageProvider>
    </GoogleOAuthProvider>
  )
}
