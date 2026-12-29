import { defaultTheme } from './default'

export const highContrastTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    foreground: '#000000',
    mutedForeground: '#2F3842',
    border: '#595959',
    primaryForeground: '#000000',
    secondary: '#145C3C',
    accent: '#8A3B14',
    success: '#145C3C',
    successSoft: '#D7EBDD',
    warning: '#8A3B14',
    warningSoft: '#F6D9CC',
    danger: '#7A1810',
    dangerSoft: '#F8D4D2',
    focus: '#000000',
    ink: '#000000',
    green: '#145C3C',
    rust: '#8A3B14',
    red: '#7A1810',
    asphalt: '#595959',
  },
} as const

export type HighContrastTheme = typeof highContrastTheme
