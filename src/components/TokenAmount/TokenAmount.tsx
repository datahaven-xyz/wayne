import {
  Group,
  Skeleton,
  type SkeletonProps,
  Text,
  type TextProps,
} from '@mantine/core';
import { memo } from 'react';
import { DisplayFallback } from '@/config/config.constants';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useFormatValue } from '@/hooks/useFormatValue';
import { useIsMounted } from '@/hooks/useIsMounted';

interface Props extends TextProps {
  amount: string | number | bigint | undefined | null;
  isLoading?: boolean;
  maxDecimals?: number;
  symbolColor?: string;
  skeletonProps?: SkeletonProps;
  withSymbol?: boolean;
  compact?: boolean;
  showLoaderBeforeMount?: boolean;
}

export const TokenAmount = memo(function TokenAmount({
  amount,
  isLoading,
  maxDecimals = 18,
  symbolColor,
  size = 'sm',
  skeletonProps,
  showLoaderBeforeMount = false,
  withSymbol = true,
  compact = false,
  ...textProps
}: Props) {
  const config = useChainConfig();
  const assetAmount = config.getAssetAmount(BigInt(amount ?? '0'));
  const isMounted = useIsMounted();
  const value = useFormatValue({
    value: assetAmount?.toDecimal(maxDecimals),
    maxDecimals,
    compact: compact,
  });

  if (!isMounted && !showLoaderBeforeMount) {
    return null;
  }

  if (isLoading) {
    return <Skeleton h={16} w={80} {...skeletonProps} />;
  }

  return (
    <Group gap={4}>
      <Text size={size} {...textProps}>
        {value || DisplayFallback.Dash}
      </Text>
      {withSymbol && (
        <Text c={symbolColor || textProps.c} size={size} {...textProps}>
          {assetAmount?.getSymbol()}
        </Text>
      )}
    </Group>
  );
});
