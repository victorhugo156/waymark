import { useContext, type ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { AccessibilityPreferencesContext } from '@/contexts/Accessibility'
import { defaultTheme } from '@/styles/themes/default'
import { highContrastTheme } from '@/styles/themes/highContrast'



export function AppThemeProvider({ children }: { children: ReactNode }) {
  const { contrastMode } = useContext(AccessibilityPreferencesContext)

  const activeTheme = contrastMode === "high" ? highContrastTheme : defaultTheme

  return (
    <ThemeProvider theme={activeTheme}>
      {children}
    </ThemeProvider>
  )
}