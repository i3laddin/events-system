'use client';
import Link, { LinkProps } from 'next/link';
import { PropsWithChildren } from 'react';


type StyledLinkProps = LinkProps & PropsWithChildren & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function StyledLink({ children, ...props }: StyledLinkProps) {
  return (
    <Link {...props}>
      {children}
    </Link>
  );
}