import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Resource,RecordData } from '../models/resource.model';
@Injectable({providedIn:'root'}) export class ApiService {
 private http=inject(HttpClient);
 list(r:Resource){return this.http.get<RecordData[]>(r.endpoint);}
 create(r:Resource,body:RecordData){return this.http.post<RecordData>(r.endpoint,body);}
 remove(r:Resource,id:number){return this.http.delete<void>(r.endpoint+'/'+id);}
 updateCase(id:number,status:string,assignedTo:string){return this.http.patch<RecordData>('/api/v1/cases/'+id,{status,assignedTo});}
 summarizeCase(id:number){return this.http.post<{summary:string}>('/api/v1/cases/'+id+'/ai-summary',{});}
 askDocument(id:number,question:string){return this.http.post<{answer:string}>('/api/v1/documents/'+id+'/ask',{question});}
}