import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Casa } from '../models/casa.model';

@Injectable({
  providedIn: 'root'
})
export class CasaService {
  private apiUrl = 'http://localhost:5000/api/casas';

  constructor(private http: HttpClient) {}

  obtenerCasas(): Observable<Casa[]> {
    return this.http.get<Casa[]>(this.apiUrl);
  }
}
