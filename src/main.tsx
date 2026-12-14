import '@fontsource-variable/geist/wght.css'
import '@fontsource/ibm-plex-sans-hebrew/400.css'
import '@fontsource/ibm-plex-sans-hebrew/500.css'
import '@fontsource/ibm-plex-sans-hebrew/600.css'
import '@fontsource/ibm-plex-sans-hebrew/700.css'
import '@fontsource/bona-nova/700.css'
import '@fontsource/frank-ruhl-libre/900.css'
import '@fontsource/karantina/700.css'
import '@fontsource/rubik/900.css'
import '@fontsource/secular-one/400.css'
import '@fontsource/suez-one/400.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
