import type { FileListResponse, FileTree } from '@storagehub-sdk/msp-client';
import type {
  DappFile,
  DappFileOrFolder,
  DappFolder,
} from '@/services/mspService/types';
import { fileListResponseSchema } from '../schemas/files.schemas';

export function mapFileEntryToFileInfo(
  filesResponse: FileListResponse,
): DappFileOrFolder[] {
  const parsed = fileListResponseSchema.parse(filesResponse);

  const children = parsed.tree.children ?? [];

  return children.map((file: FileTree) => {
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
      type: 'file',
      status: file.status,
      uploadedAt: file.uploadedAt,
    } satisfies DappFile;
  });
}
