import { Injectable } from '@angular/core';
import { Pollution } from './model/pollution';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { from, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PollutionService {
  
  constructor(private http:HttpClient) { }
  
  public getAll() : Observable<Pollution[]> {
    return this.http.get<Pollution[]>(environment.backendClient);
  }

  //Version fichier JSON dynamique
  /*public getById(id: String) : Observable<Pollution> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.get<Pollution>(url);
      map((pollutions: Pollution[]) => pollutions.find(p => p.id === id))));
  }*/

  //Version fichier JSON statique (pour déploiement sur Render)
  public getById(id: string): Observable<Pollution> {
  return this.getAll().pipe(
    map((pollutions: Pollution[]) => {
      const found = pollutions.find(p => p.id === id);
      if (!found) {
        throw new Error(`Pollution avec l'id "${id}" non trouvée`);
      }
      return found;
    })
  );
}
  
  public create(pollution: Pollution) {
    return this.http.post<Pollution>(environment.backendClient, pollution);
  }

  //Version fichier JSON dynamique
  /*public update(pollution: Pollution) : Observable<Pollution> {
    const url = `${environment.backendClient}/${pollution.id}`;
    return this.http.patch<Pollution>(url, pollution);
  }

  public deleteById(id: String) : Observable<void> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.delete<void>(url);
  }*/

  //Version statique (sans modification pour déploiement sur Render)
  public update(pollution: Pollution) : Observable<Pollution> {
    return of(pollution);
  }

  public deleteById(id: String) : Observable<void> {
    return of(undefined);
  }
}
