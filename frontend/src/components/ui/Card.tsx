'use client';
import styled from 'styled-components';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

export const Card = styled.div<CardProps>`
  min-height: 200px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: ${({ theme }) => theme.spacing.md};
  transition: ${({ theme }) => theme.transitions.default};
  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;


export const SkeletonCard = styled.div`
  min-height: 320px;
  background: #f3f3f3;
  border-radius: 8px;
  animation: pulse 1.5s infinite ease-in-out;
  @keyframes pulse {
    0% { background-color: #f3f3f3; }
    50% { background-color: #eaeaea; }
    100% { background-color: #f3f3f3; }
  }
`;
