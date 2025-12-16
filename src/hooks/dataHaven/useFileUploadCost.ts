import { useMemo } from 'react';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import { calculateUploadCost } from '@/utils/cost/uploadCost';

export function useFileUploadCost(fileSize: number | undefined) {
  const chain = useChainConfig();
  const { data: valuePropositions, isLoading: isValuePropositionsLoading } =
    useValuePropositions();

  const valueProp = valuePropositions?.[0];

  const costs = useMemo(() => {
    if (!valueProp || fileSize === undefined) {
      return undefined;
    }

    return calculateUploadCost({
      fileSizeBytes: fileSize,
      pricePerGbPerBlock: valueProp.valueProp.pricePerGbPerBlock,
      blockTimeSeconds: chain.blockTime,
    });
  }, [chain.blockTime, fileSize, valueProp]);

  return {
    costs,
    valuePropId: valueProp?.id as `0x${string}` | undefined,
    isLoading: isValuePropositionsLoading,
  };
}
