import { ComponentProps, ComponentPropsWithoutRef } from 'react';
import { Button } from './Button';
import Link from 'next/link';

type PaginationButtonProps =
  | (ComponentProps<typeof Link> & { 
      disabled?: false;
      variant?: ComponentProps<typeof Button>['variant'];
      size?: ComponentProps<typeof Button>['size'];
      'aria-label'?: string;
    })
  | (ComponentPropsWithoutRef<'button'> & { 
      disabled: true;
      variant?: ComponentProps<typeof Button>['variant'];
      size?: ComponentProps<typeof Button>['size'];
      'aria-label'?: string;
    });

export function PaginationButton(props: PaginationButtonProps) {
  const { variant = 'outline', size = 'md', 'aria-label': ariaLabel, ...restProps } = props;

  if (restProps.disabled) {
    const { disabled, ...rest } = restProps;
    return (
      <Button variant={variant} size={size} disabled={disabled} asChild aria-label={ariaLabel}>
        <button {...rest} />
      </Button>
    );
  }

  return (
    <Button variant={variant} size={size} asChild aria-label={ariaLabel}>
      <Link {...restProps} />
    </Button>
  );
}