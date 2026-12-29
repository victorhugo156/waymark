import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import './index.css'
import { GlobalStyle } from './styles/global.ts'
import { AuthContextProvider } from './contexts/AuthContext.tsx'
import { AccessibilityPreferencesProvider } from './contexts/Accessibility.tsx'
import { AppThemeProvider } from './providers/AppThemeProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <AuthContextProvider>
        <AccessibilityPreferencesProvider>
          <AppThemeProvider>
            <GlobalStyle />
              <App />
          </AppThemeProvider>
        </AccessibilityPreferencesProvider>
      </AuthContextProvider>
  </StrictMode>
)
