export function useStorageRequestParams() {
  return {
    bucketId,
    fileLocation,
    fingerprint,
    fileSize,
    peerIds,
    replicationLevel,
    replicas,
  };
}
