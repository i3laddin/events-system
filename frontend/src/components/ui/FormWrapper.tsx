import { Card } from "./Card";
import { Container, Stack } from "./Container";
import { Heading } from "./Heading";
import { Text } from "./Text";

type FormWrapperProps = {
    title: string;
    onSubmit: (e: React.FormEvent) => void;
    children: React.ReactNode;
  };
  
  export function FormWrapper({ title, onSubmit, children }: FormWrapperProps) {
    return (
      <Container>
        <Card>
          <Heading $size="lg">{title}</Heading>
          <form onSubmit={onSubmit} noValidate>
            <Stack $gap="24px">
              {children}
            </Stack>
          </form>
        </Card>
      </Container>
    );
  }
  