// src/app/main.tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import "./index.css";
import { AppProviders } from '@/app/providers/AppProviders';

const container = document.getElementById('root')

if (!container) throw new Error('Root container missing in index.html')

const root = createRoot(container)

root.render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>
)
