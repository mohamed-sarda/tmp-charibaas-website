'use client';

import dynamic from 'next/dynamic';

export const DataIntegration = dynamic(() => import('./DataIntegration'), {
  ssr: false,
  loading: () => <div className="h-[500px]" />, // Placeholder to prevent layout shift
});

export const ProcessInstallation = dynamic(() => import('./ProcessInstallation'), {
  ssr: false,
  loading: () => <div className="h-[500px]" />,
});
