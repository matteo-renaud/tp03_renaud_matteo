import { Injectable } from '@angular/core';
import { Pollution } from './model/pollution';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PollutionService {
  
  constructor(private http:HttpClient) { }
  
  public getAll() : Observable<Pollution[]> {
    return this.http.get<Pollution[]>(environment.backendClient);
  }

  public getById(id: String) : Observable<Pollution> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.get<Pollution>(url);
  }
  
  public create(pollution: Pollution) {
    return this.http.post<Pollution>(environment.backendClient, pollution);
  }

  public update(pollution: Pollution) : Observable<Pollution> {
    const url = `${environment.backendClient}/${pollution.id}`;
    return this.http.patch<Pollution>(url, pollution);
  }

  public deleteById(id: String) : Observable<void> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.delete<void>(url);
  }
}
