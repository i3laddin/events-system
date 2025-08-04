'use client';

import styled from 'styled-components';

type HeadingProps = {
  $size?: 'xl' | 'lg' | 'md' | 'sm' | 'xs';
};

export const Heading = styled.h2<HeadingProps>`
  font-size: ${({ $size = 'md', theme }) => {
    const { fontSizes } = theme;
    switch ($size) {
      case 'xl': return fontSizes['2xl'];
      case 'lg': return fontSizes.xl;
      case 'md': return fontSizes.lg;
      case 'sm': return fontSizes.md;
      case 'xs': return fontSizes.sm;
      default: return fontSizes.lg;
    }
  }};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;
