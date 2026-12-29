import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {

    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
  }

  html,
  body,
  #root {
    min-height: 100%;
  }

  body {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.foreground};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: ${({ theme }) => theme.fontSizes.base};
    font-weight: ${({ theme }) => theme.fontWeights.regular};
    line-height: ${({ theme }) => theme.lineHeights.normal};
    overflow-wrap: anywhere;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    margin: 0;
  }

  html.increased-text-spacing body {
  letter-spacing: 0.12em;
  word-spacing: 0.16em;
}

html.increased-text-spacing :is(
  h1, h2, h3, h4, h5, h6,
  p, a, button, label, input, textarea
) {
  letter-spacing: 0.12em;
  word-spacing: 0.16em;
  line-height: 1.5;
}

html.increased-text-spacing p {
  margin-block-end: 2em;
}

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: ${({ theme }) => theme.fonts.display};
    color: ${({ theme }) => theme.colors.ink};
  }

  ul,
  ol {
    list-style: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  html.underline-links a {
  text-decoration-line: underline;
  text-underline-offset: 0.2em;
}

  button {
    font-family: inherit;
    font-size: inherit;
    cursor: pointer;
  }

  img,
  svg,
  video {
    display: block;
    max-width: 100%;
  }

  input,
  textarea,
  select,
  button {
    font-family: inherit;
    font-size: inherit;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`
