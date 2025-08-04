'use client';
import * as Toolbar from '@radix-ui/react-toolbar';
import styled from 'styled-components';
import { usePathname, useSearchParams } from 'next/navigation';
import { Button } from './Button';
import { PaginationButton } from './PaginationButton';
import { StyledLink } from './Link';

type Props = {
  currentPage: number;
  totalPages: number;
};

const PaginationRoot = styled(Toolbar.Root)`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.lg};
  min-height: 64px; 
  align-items: center;
`;

const PageButton = styled(Button)<{ $active?: boolean }>`
  ${({ $active, theme }) =>
    $active ?
    `
      background: ${theme.colors.primary};
      color: white;
      border-color: ${theme.colors.primary};
    ` : `&:hover {
      background: ${theme.colors.primary};
      color: white;
      border-color: ${theme.colors.primary};
    }
    `
  }
`;

export function Pagination({ currentPage, totalPages }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const buildLink = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    return `${pathname}?${params.toString()}`;
  };

  const buildPages = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }

    return pages;
  };

  return (
    <PaginationRoot aria-label="Pagination controls">
      <PaginationButton
        disabled={currentPage === 1}
        href={buildLink(currentPage - 1)}
        variant="outline"
        size="sm"
        aria-label="Go to previous page"
      >
        Previous
      </PaginationButton>

      {buildPages().map((page, idx) =>
        page === '...' ? (
          <span key={idx} style={{ alignSelf: 'center', padding: '0 6px' }}>…</span>
        ) : (
          <PageButton
            asChild
            variant="outline"
            key={idx}
            $active={page === currentPage}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            <StyledLink href={buildLink(page as number)}>{page}</StyledLink>
          </PageButton>
        )
      )}

      <PaginationButton 
        disabled={currentPage === totalPages}
        href={buildLink(currentPage + 1)}
        variant="outline"
        size="sm"
        aria-label="Go to next page"
      >
        Next
      </PaginationButton>
    </PaginationRoot>
  );
}