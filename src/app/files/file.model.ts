import { FileType } from './file-type.enum';

export interface IFile {
  name: string;
  imageName: string;
  fileSize: number;
  userName: string;
  fileType: FileType;
}