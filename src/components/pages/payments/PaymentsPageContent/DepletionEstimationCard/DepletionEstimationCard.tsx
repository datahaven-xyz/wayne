import { Box, Card, Group, Text } from '@mantine/core';
import { IconCircleFilled } from '@tabler/icons-react';

export const DepletionEstimationCard = () => {
  return (
    <Card p={'xl'} h={'100%'}>
      <Group fw={500}>
        <IconCircleFilled color="var(--mantine-color-other-dhLightGreen)" />
        Depletion Estimation
      </Group>

      <Box mt={'xl'}>
        <Text
          fw={500}
          display="flex"
          style={{ alignItems: 'center' }}
          size={'64px'}
        >
          09/20/2025
        </Text>
      </Box>

      <Text mt={'lg'}>
        approx. 90 days of storage remaining at current usage
      </Text>
    </Card>
  );
};
