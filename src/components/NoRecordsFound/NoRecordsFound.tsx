import { Stack, type StackProps, Text } from '@mantine/core';
import { IconFolderX } from '@tabler/icons-react';

interface Props extends StackProps {
  label: string;
}

export const NoRecordsFound = ({ label, ...others }: Props) => {
  return (
    <Stack my={'md'} align={'center'} {...others}>
      <IconFolderX size={45} stroke={1.5} />
      <Text>{label}</Text>
    </Stack>
  );
};
