import { FileType } from './file-type.enum'; // Assuming you have this enum

export interface IFile {
  name: string;
  size: number;      
  user: string;
  path: string;      
  type: FileType;    
}