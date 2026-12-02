import React from 'react';
import { constructMetadata } from '@/lib/metadata';
import { CookiePreferencesClient } from './CookiePreferencesClient';

export const metadata = constructMetadata({
  title: 'Cookie Preferences | CademyX',
  description:
    'Manage and customize your cookie consent preferences on CademyX. Control strictly necessary, functional, analytics, and marketing cookies at any time.',
  canonical: '/cookie-preferences',
  noIndex: true,
});

export default function CookiePreferencesPage() {
  return <CookiePreferencesClient />;
}
