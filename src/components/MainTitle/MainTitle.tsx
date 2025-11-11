import { Box, Group, Title, type TitleProps, Tooltip } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';
import type { JSX } from 'react';

type Props = {
  title: string;
  tooltip?: string;
};

export const MainTitle = ({
  title,
  tooltip,
  ...others
}: TitleProps & Props): JSX.Element => {
  return (
    <Title size={'h1'} tt={'uppercase'} mb={'lg'} {...others}>
      <Group gap={2}>
        {title}
        {tooltip && (
          <Tooltip label={tooltip}>
            <Box>
              <IconInfoCircle size={16} />
            </Box>
          </Tooltip>
        )}
      </Group>
    </Title>
  );
};
