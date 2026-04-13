import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private http: HttpClient) { }

  getFauna(): Observable<any[]> {
    return this.http.get<any[]>('assets/data/fauna.json');
  }

  getFlora(): Observable<any[]> {
    return this.http.get<any[]>('assets/data/flora.json');
  }

  getEcosistemas(): Observable<any[]> {
    return this.http.get<any[]>('assets/data/ecosistemas.json');
  }

  getAfiches(): Observable<any[]> {
    return this.http.get<any[]>('assets/data/afiche.json');
  }

  getProductos(): Observable<any[]> {
    return this.http.get<any[]>('assets/data/productos.json');
  }

}