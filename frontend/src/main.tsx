import React from 'react'
import ReactDOM from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App.tsx'
import './index.css'

// Reload automatically when a newly deployed chunk replaces an old lazy-loaded route chunk
window.addEventListener('vite:preloadError', () => {
  window.location.reload()
})

// Register PWA Service Worker with immediate update checks and auto-reload when a new deploy activates
registerSW({
  immediate: true,
  onRegisteredSW(swUrl, registration) {
    if (!registration) return

    const checkForUpdate = async () => {
      if (navigator.onLine === false) return
      try {
        const resp = await fetch(swUrl, {
          cache: 'no-store',
          headers: {
            cache: 'no-store',
            'cache-control': 'no-cache',
          },
        })
        if (resp.status === 200) {
          await registration.update()
        }
      } catch {
        // Ignore transient offline/network errors
      }
    }

    // Re-check whenever user switches back to the tab or reopens the installed PWA
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        void checkForUpdate()
      }
    })

    // Periodic background check every 30 minutes for long-lived sessions
    window.setInterval(() => {
      void checkForUpdate()
    }, 30 * 60 * 1000)
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
