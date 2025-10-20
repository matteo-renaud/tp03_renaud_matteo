import { Injectable } from '@angular/core';
import { Pollution } from './model/pollution';
import { HttpClient, HttpParams } from '@angular/common/http';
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

  public create(pollution: Pollution) {
    return this.http.post<Pollution>(environment.backendClient, pollution);
  }

  public getAllByTitre(titre: string): Observable<Pollution[]> {
    return this.getAll().pipe(
      map((pollutions: Pollution[]) => 
        pollutions.filter(p => p.titre.toLowerCase().includes(titre.toLowerCase()))
      )
    );
  }

  //Version fichier JSON dynamique
  /*public getById(id: String) : Observable<Pollution> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.get<Pollution>(url);
      map((pollutions: Pollution[]) => pollutions.find(p => p.id === id))));
  }
  
  public update(pollution: Pollution) : Observable<Pollution> {
    const url = `${environment.backendClient}/${pollution.id}`;
    return this.http.patch<Pollution>(url, pollution);
  }

  public deleteById(id: String) : Observable<void> {
    const url = `${environment.backendClient}/${id}`;
    return this.http.delete<void>(url);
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

  public update(pollution: Pollution) : Observable<Pollution> {
    return of(pollution); // Simulation mise à jour
  }

  public deleteById(id: String) : Observable<void> {
    return of(undefined); // Simulation suppression
  }
}
