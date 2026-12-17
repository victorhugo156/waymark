import styled from 'styled-components'

type AccessibilityValue = 'yes' | 'no' | 'unknown'

export const Container = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.375rem;
  min-width: 0;
  max-width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }
`

export const Label = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.foreground};
`

export const StatusBadge = styled.span<{ $status: AccessibilityValue }>`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  gap: min(0.375rem, 6px);

  padding: 0.25rem min(0.625rem, 10px);
  border-radius: 0.5rem;

  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};

  svg {
    flex-shrink: 0;
  }

  color: ${({ $status, theme }) =>
        $status === 'yes'
            ? theme.colors.success
            : $status === 'no'
                ? theme.colors.danger
                : theme.colors.foreground};

  background-color: ${({ $status, theme }) =>
        $status === 'yes'
            ? theme.colors.successSoft
            : $status === 'no'
                ? theme.colors.dangerSoft
                : theme.colors.muted};
`