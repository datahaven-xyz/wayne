import { Box, Card, Divider, Group, Text } from '@mantine/core';
import { IconCircleFilled } from '@tabler/icons-react';

export const BalanceCard = () => {
  return (
    <Card py={'xl'}>
      <Box px={'lg'} fw={500}>
        <Group>
          <IconCircleFilled color="var(--mantine-color-other-dhLightGreen)" />{' '}
          Balance
        </Group>
        <Group align="start" mt={'md'}>
          <Text mt={6}>In Contract:</Text>
          <Box ml={12}>
            <Text
              fw={500}
              display="flex"
              style={{ alignItems: 'center' }}
              size={'64px'}
            >
              400.25
              <Text span fw={500} ml={16} size="md">
                $HAVE
              </Text>
            </Text>
            <Text>$60 USD</Text>
          </Box>
        </Group>
      </Box>
      <Card.Section>
        <Divider my={'lg'} color={'var(--mantine-color-other-dhBeige)'} />
      </Card.Section>
      <Group align="start" px={'lg'} pt={'xl'}>
        <Text mt={6}>In Contract:</Text>
        <Box ml={12}>
          <Text
            fw={500}
            display="flex"
            style={{ alignItems: 'center' }}
            size={'64px'}
          >
            50
            <Text span fw={500} ml={16} size="md">
              $HAVE
            </Text>
          </Text>
          <Text>$10 USD</Text>
        </Box>
      </Group>
    </Card>
  );
};
