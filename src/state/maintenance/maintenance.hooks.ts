import { useAtomValue } from 'jotai';
import { useChainKey } from '@/hooks/useChainKey';
import { maintenanceModeChainKeysAtom } from './maintenance.atoms';

export function useMaintenanceMode(): boolean {
  const chainKey = useChainKey();
  const maintenanceChainKeys = useAtomValue(maintenanceModeChainKeysAtom);

  return maintenanceChainKeys.includes(chainKey.toLowerCase());
}
