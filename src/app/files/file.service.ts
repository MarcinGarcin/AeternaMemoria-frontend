import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IFile } from './file.model';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  constructor(private http: HttpClient) { }

    getFiles() {
      return this.http.get<IFile[]>('/api/items');
    }

    getFilesByPath(path: string) {
      return this.http.get<IFile[]>(`/api/items/${path}`);
    }

    downloadFileByPath(path: string) {
      return this.http.get(`/api/download/${path}`, {responseType: 'blob' });
    }

  
}