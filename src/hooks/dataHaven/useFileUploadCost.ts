import { useMemo } from 'react';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import { calculateUploadCost } from '@/utils/cost/uploadCost';

export function useFileUploadCost(fileSize: number | undefined) {
  // size: 2181475 = 2.181.475 bytes (2,2 MB on disk)

  //   [
  //     {
  //         "id": "0x628a23c7aa64902e13f63ffdd0725e07723745f84cabda048d901020d200da1e",
  //         "valueProp": {
  //             "pricePerGbPerBlock": 18520000000,
  //             "commitment": [
  //                 0
  //             ],
  //             "bucketDataLimit": 107374182400,
  //             "available": true
  //         }
  //     }
  // ]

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
