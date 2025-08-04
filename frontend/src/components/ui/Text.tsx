'use client';

import styled from 'styled-components';

type TextVariants = {
  $size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  $weight?: 'regular' | 'medium' | 'bold';
  $variant?: 'default' | 'muted' | 'error' | 'success' | 'warning';
};

export const Text = styled.p<TextVariants>`
  font-size: ${({ $size = 'md', theme }) => theme.fontSizes[$size]};
  font-weight: ${({ $weight = 'regular', theme }) => theme.fontWeights[$weight]};
  color: ${({ $variant = 'default', theme }) => {
    switch ($variant) {
      case 'muted':
        return theme.colors.textSecondary;
      case 'error':
        return theme.colors.danger;
      case 'success':
        return theme.colors.success;
      case 'warning':
        return theme.colors.warning;
      default:
        return theme.colors.text;
    }
  }};
  margin: 0;
`;
