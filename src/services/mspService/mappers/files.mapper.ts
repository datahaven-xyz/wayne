import type { FileListResponse } from '@storagehub-sdk/msp-client';
import type {
  DappFile,
  DappFileOrFolder,
  DappFolder,
} from '@/services/mspService';
import {
  type FileEntry,
  type FileListDto,
  fileEntrySchema,
  fileListResponseSchema,
} from '../schemas/files.schemas';

// {
//   "bucketId": "e84958fb46f1abbefbe3db3937e24720f003a6f506080a3b218eaa9daa033acf",
//   "files": [
//       {
//           "name": "/",
//           "type": "folder",
//           "children": [
//               {
//                   "name": "6-DataHaven-Mark.png",
//                   "type": "file",
//                   "sizeBytes": 17718,
//                   "fileKey": "f419c0392218b50fa345485dce85c89cf6dc4c6ac8be1f19ec8145dd70d8668c"
//               },
//               {
//                   "name": "7-DataHaven-AlternateMark-Green.png",
//                   "type": "file",
//                   "sizeBytes": 13229,
//                   "fileKey": "17e39e2fc2adc1f1f82db0de90293453cad35dc3d0d47c01781a74550ac6146b"
//               },
//               {
//                   "name": "root-folder",
//                   "type": "folder",
//                   "children": []
//               }
//           ]
//       }
//   ]
// }
export function mapFileEntryToFileInfo(
  filesResponse: FileListResponse,
): DappFileOrFolder[] {
  const parsed = fileListResponseSchema.parse(filesResponse) as FileListDto;
  const root = parsed.files[0];
  const children = root && root.type === 'folder' ? (root.children ?? []) : [];

  return children.map((file: FileEntry) => {
    const entry = fileEntrySchema.parse(file) as FileEntry;
    if (entry.type === 'folder') {
      return {
        name: entry.name,
        type: 'folder',
      } satisfies DappFolder;
    }
    return {
      fileKey: entry.fileKey,
      name: entry.name,
      sizeBytes: entry.sizeBytes,
      type: 'file',
    } satisfies DappFile;
  });
}
