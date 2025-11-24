import './index.css'
import '@ant-design/v5-patch-for-react-19'

import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router'
import GlobalHooks from './hooks/GlobalHooks.tsx'

const queryClient = new QueryClient()

// console.log = function () {}
// console.warn = function () {}
// console.error = function () {}

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <GlobalHooks />
      <App />
    </BrowserRouter>
  </QueryClientProvider>
)
