'use client';
import styled from 'styled-components';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

export const Container = styled.div<ContainerProps>`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

export const Flex = styled.div<{
  $justify?: string;
  $align?: string;
  $gap?: string;
  $direction?: 'row' | 'column';
}>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction || 'row'};
  justify-content: ${({ $justify }) => $justify || 'flex-start'};
  align-items: ${({ $align }) => $align || 'stretch'};
  gap: ${({ $gap, theme }) => $gap || theme.spacing.md};
`;

export const Grid = styled.div<{
  $columns?: string;
  $gap?: string;
}>`
  display: grid;
  gap: ${({ $gap, theme }) => $gap || theme.spacing.lg};
  grid-template-columns: ${({ $columns }) =>
    $columns || 'repeat(auto-fit, minmax(280px, 1fr))'};
`;

export const Stack = styled.div<{
  $gap?: string;
}>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap, theme }) => $gap || theme.spacing.md};
`;
