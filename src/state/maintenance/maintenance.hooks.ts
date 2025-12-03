import { useAtomValue } from 'jotai';
import { maintenanceModeAtom } from './maintenance.atoms';

export function useMaintenanceMode(): boolean {
  return useAtomValue(maintenanceModeAtom);
}
