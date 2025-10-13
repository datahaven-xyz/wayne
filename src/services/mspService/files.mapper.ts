import type { FileListResponse, FileTree } from '@storagehub-sdk/msp-client';

export type DappFile = {
  name: string;
  type: 'file';
  sizeBytes: number;
  fileKey: string;
};
export type DappFolder = {
  name: string;
  type: 'folder';
};
export type DappFileOrFolder = DappFile | DappFolder;

// {
//     "bucketId": "e84958fb46f1abbefbe3db3937e24720f003a6f506080a3b218eaa9daa033acf",
//     "files": [
//         {
//             "name": "/",
//             "type": "folder",
//             "children": [
//                 {
//                     "name": "7-DataHaven-AlternateMark-Green.png",
//                     "type": "file",
//                     "sizeBytes": 13229,
//                     "fileKey": "17e39e2fc2adc1f1f82db0de90293453cad35dc3d0d47c01781a74550ac6146b"
//                 },
//                 {
//                     "name": "root-folder",
//                     "type": "folder",
//                     "children": []
//                 }
//             ]
//         }
//     ]
// }

export function isFile(params: DappFileOrFolder): params is DappFile {
  return params.type === 'file';
}

export function isFolder(params: DappFileOrFolder): params is DappFolder {
  return params.type === 'folder';
}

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
