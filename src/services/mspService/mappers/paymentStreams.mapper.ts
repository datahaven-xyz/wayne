import type { PaymentStreamsResponse } from '@storagehub-sdk/msp-client';
import { paymentStreamsSchema } from '@/services/mspService/schemas/paymentStreams.schemas';
import type { DappPaymentStream } from '@/services/mspService/types';

function mapPaymentStream(
  dto: PaymentStreamsResponse['streams'][number],
): DappPaymentStream {
  return {
    provider: dto.provider,
    providerType: dto.providerType,
    totalAmountPaid: dto.totalAmountPaid,
    costPerTick: dto.costPerTick,
  };
}

export function mapPaymentStreams(result: PaymentStreamsResponse): {
  streams: DappPaymentStream[];
} {
  const parsed = paymentStreamsSchema.parse(result);

  return {
    streams: parsed.streams.map(mapPaymentStream),
  };
}
