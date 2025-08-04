'use client';

import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import styled from 'styled-components';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { StyledLink } from './ui/Link';

const NavRoot = styled(NavigationMenu.Root)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  min-height: 100px;
`;

const NavList = styled(NavigationMenu.List)`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  list-style: none;
  align-items: center;
`;

const NavItem = styled(NavigationMenu.Item)<{ $active?: boolean }>`
  a {
    color: ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.text)};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    text-decoration: none;
    padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
    border-radius: ${({ theme }) => theme.radii.md};
    transition: ${({ theme }) => theme.transitions.default};

    &:hover {
      background: ${({ theme }) => theme.colors.background};
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export function Navigation() {
  const pathname = usePathname();
  const { isAuthenticated, isLoading, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <NavRoot aria-label="Main navigation">
        <div style={{ width: '100px', height: '24px', background: '#eee', borderRadius: '4px' }} />
        <div style={{ width: '200px', height: '24px', background: '#eee', borderRadius: '4px' }} />
      </NavRoot>
    );
  }

  return (
    <NavRoot aria-label="Main navigation">
      <StyledLink href="/" aria-current={pathname === '/' ? 'page' : undefined}>
        <strong>Evently</strong>
      </StyledLink>

      <NavList>
        {isAuthenticated && (
          <>
            <NavItem $active={pathname === '/create-event'}>
              <StyledLink href="/create-event" aria-current={pathname === '/create-event' ? 'page' : undefined}>
                Create Event
              </StyledLink>
            </NavItem>
            <NavItem $active={pathname === '/my-events'}>
              <StyledLink href="/my-events" aria-current={pathname === '/my-events' ? 'page' : undefined}>
                My Events
              </StyledLink>
            </NavItem>
          </>
        )}

        {!isAuthenticated && !isLoading && (
          <NavItem>
            <StyledLink href="/login">
              <Button variant="primary" size="sm" aria-label="Log in to account">
                Login
              </Button>
            </StyledLink>
          </NavItem>
        )}

        {isAuthenticated && (
          <NavItem>
            <Button variant="outline" size="sm" onClick={logout} aria-label="Log out of account">
              Logout
            </Button>
          </NavItem>
        )}
      </NavList>
    </NavRoot>
  );
}