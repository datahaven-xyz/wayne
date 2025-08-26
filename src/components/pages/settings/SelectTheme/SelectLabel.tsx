import { Center } from '@mantine/core';

type SelectLabelProps = {
  icon: React.ReactNode;
  label: string;
};

export const SelectLabel = ({ icon, label }: SelectLabelProps) => {
  return (
    <Center style={{ gap: 10 }}>
      {icon}
      <span>{label}</span>
    </Center>
  );
};
