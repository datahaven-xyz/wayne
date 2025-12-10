import type { TextProps, TooltipProps } from '@mantine/core';
import { Text, Tooltip } from '@mantine/core';
import type { JSX } from 'react';

type TruncatedTextProps = {
  text: string | null | undefined;
  lineClamp?: number;
  textProps?: TextProps;
  tooltipProps?: Partial<TooltipProps>;
};

export const TruncatedText = ({
  text,
  lineClamp = 1,
  textProps,
  tooltipProps,
}: TruncatedTextProps): JSX.Element => {
  const value = text ?? '';
  const content = (
    <Text
      lineClamp={lineClamp}
      {...textProps}
      style={{
        minWidth: 0,
        ...(textProps?.style ?? {}),
      }}
      title={value}
      aria-label={value}
    >
      {value}
    </Text>
  );

  if (!value) {
    return content;
  }

  return (
    <Tooltip label={value} multiline withinPortal {...tooltipProps}>
      {content}
    </Tooltip>
  );
};
