import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';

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

  const { data: valuePropositions } = useValuePropositions();
  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useFileUploadCost.ts:5 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* valuePropositions = ');
  console.log(valuePropositions);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );
  //   const valuePropId = valuePropositions?.[0]?.id as `0x${string}` | undefined;

  //   return valuePropId;
}
