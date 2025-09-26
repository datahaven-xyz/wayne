// Keep trivial wagmi & appkit hooks here to standardize imports across the app.

export {
  useAppKit,
  useAppKitAccount,
  useAppKitBalance,
  useAppKitNetwork,
  useDisconnect,
} from '@reown/appkit/react';
export {
  usePublicClient,
  useReadContract,
  useReadContracts,
  useSimulateContract,
  useWaitForTransactionReceipt,
  useWalletClient,
  useWatchAsset,
  useWriteContract,
} from 'wagmi';
