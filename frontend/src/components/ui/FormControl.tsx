import { memo } from 'react';
import { Input } from '@/components/ui/Input';
import { TextArea } from '@/components/ui/Textarea';
import styled from 'styled-components';
import * as RadixLabel from '@radix-ui/react-label';

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  value: string | number;
  onChange: (value: any) => void;
  placeholder?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  autoComplete?: string;
  min?: number;
};

const Wrapper = styled.div`
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const StyledLabel = styled(RadixLabel.Root)`
  font-weight: 500;
  font-size: 0.95rem;
`;

const ErrorText = styled.span`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.85rem;
`;

const HelperText = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.85rem;
`;

interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  label?: string;
  htmlFor?: string;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
}

export const FormField = ({
  label,
  htmlFor,
  error,
  helperText,
  as,
  children,
  ...props
}: FormFieldProps) => {
  return (
    <Wrapper as={as} {...props}>
      {label && <StyledLabel htmlFor={htmlFor}>{label}</StyledLabel>}
      {children}
      {error ? (
        <ErrorText id={`${htmlFor}-error`}>{error}</ErrorText>
      ) : (
        helperText && <HelperText>{helperText}</HelperText>
      )}
    </Wrapper>
  );
};

export const Field = memo(({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  multiline = false,
  rows = 4,
  required = true,
  autoComplete,
  min
}: FieldProps) => (
  <FormField label={label} htmlFor={id} error={error}>
    {multiline ? (
      <TextArea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
    ) : (
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        min={min}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
    )}
  </FormField>
));