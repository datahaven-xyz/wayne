'use client';
import { Box, Text, Title, type TitleProps, Tooltip } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';
import { type JSX, useState } from 'react';

type Props = {
  title: string;
  tooltip?: string;
};

export const MainTitle = ({
  title,
  tooltip,
  ...others
}: TitleProps & Props): JSX.Element => {
  const [opened, setOpened] = useState(false);

  return (
    <Tooltip
      events={{ hover: true, focus: true, touch: false }}
      label={tooltip}
      multiline
      opened={opened}
    >
      <Title
        display={'flex'}
        style={{ alignItems: 'center' }}
        tt={'uppercase'}
        onClick={() => setOpened((o) => !o)}
        mb={'lg'}
        {...others}
      >
        <Text component="span" fw={'inherit'} fz={'inherit'} lineClamp={1}>
          {title}
        </Text>
        {tooltip && (
          <Box ml={'sm'}>
            <IconInfoCircle size={16} />
          </Box>
        )}
      </Title>
    </Tooltip>
  );
};
