import type { FileListResponse, FileTree } from '@storagehub-sdk/msp-client';
import type {
  DappFile,
  DappFileOrFolder,
  DappFolder,
} from '@/services/mspService/types';

export function mapFileEntryToFileInfo(
  filesResponse: FileListResponse,
): DappFileOrFolder[] {
  // @ts-expect-error - SDK type definition is incorrect for children property
  const files = filesResponse.files[0].children as FileTree[];

  return files.map((file: FileTree) => {
    if (file.type === 'folder') {
      return {
        name: file.name,
        type: 'folder',
      } satisfies DappFolder;
    }
    return {
      fileKey: file.fileKey,
      name: file.name,
      sizeBytes: file.sizeBytes,
      type: file.type,
    } satisfies DappFile;
  });
}
