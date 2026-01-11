'use client';

import { Container } from '@mantine/core';
import { NotFoundPage } from '@/components/NotFoundPage';

export default function NotFound() {
  return (
    <Container>
      <NotFoundPage
        title="This page is missing"
        description="The page you are looking for might have been removed, renamed, or is temporarily unavailable."
        actionHref="/"
        actionLabel="Go back home"
      />
    </Container>
  );
}
