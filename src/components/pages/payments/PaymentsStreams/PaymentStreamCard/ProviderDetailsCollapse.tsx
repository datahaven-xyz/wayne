import {
  Badge,
  Box,
  Collapse,
  Group,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import type { MspMetadata } from '@/hooks/chain/substrate/useMspMetadata';
import type { BspMetadata } from '@/services/mspService/schemas/bspMetadata.schema';

type Props = {
  metadata?: BspMetadata | MspMetadata;
  children: React.ReactNode;
};
export const ProviderDetailsCollapse = ({ metadata, children }: Props) => {
  const [opened, { toggle }] = useDisclosure(false);
  const isInsolvent = metadata && metadata.capacity <= metadata.capacityUsed;

  return (
    <>
      <UnstyledButton onClick={toggle} w="100%">
        <Box px="md" py="sm">
          <Group justify="space-between">
            <Text size="sm" fw={500}>
              Provider Details
            </Text>

            <Group>
              <Badge
                size="sm"
                variant="dot"
                color={isInsolvent ? 'red' : 'dhGreen'}
                radius="xl"
              >
                {isInsolvent ? 'Insolvent' : 'Ready'}
              </Badge>

              {opened ? (
                <IconChevronUp
                  size={16}
                  color="var(--mantine-color-other-dhSoil)"
                />
              ) : (
                <IconChevronDown
                  size={16}
                  color="var(--mantine-color-other-dhSoil)"
                />
              )}
            </Group>
          </Group>
        </Box>
      </UnstyledButton>

      <Collapse in={opened}>
        <Box px="md" pb={'md'}>
          {children}
        </Box>
      </Collapse>
    </>
  );
};
