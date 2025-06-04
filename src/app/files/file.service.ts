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
}

