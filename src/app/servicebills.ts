import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, tap, catchError, of } from 'rxjs';
import { Gasto } from './features/bills/gasto.model';


interface ExpenseApi {
  id: number;
  description: string;
  amount: number;
  date: string;
  category: number;
}



interface LoginResponse {
  username: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class BillsService {


  private readonly apiUrl = 'https://localhost:7072';


  private readonly categoriaToApi: Record<string, number> = {
    'Alimentación':    0,
    'Transporte':      1,
    'Entretenimiento': 2,
    'Servicios':       3,
    'Salud':           4,
    'Otros':           5,
  };


  private readonly apiToCategoria: Record<number, string> = {
    0: 'Alimentación',
    1: 'Transporte',
    2: 'Entretenimiento',
    3: 'Servicios',
    4: 'Salud',
    5: 'Otros',
  };


  readonly isAuthenticated = signal(this.hasToken());

  constructor(private http: HttpClient) {}


  getExpenses(): Observable<Gasto[]> {
    return this.http
      .get<ExpenseApi[]>(`${this.apiUrl}/expenses`)
      .pipe(map((lista) => lista.map((e) => this.toGasto(e))));
  }


  addExpense(gasto: Gasto): Observable<void> {
    return this.http
      .post(`${this.apiUrl}/expenses/add`, this.toExpenseApi(gasto), { responseType: 'text' })
      .pipe(map(() => undefined));
  }


  updateExpense(id: number, gasto: Gasto): Observable<Gasto> {
    return this.http
      .put<ExpenseApi>(
        `${this.apiUrl}/expenses/update/${id}`,
        this.toExpenseApi(gasto)
      )
      .pipe(map((e) => this.toGasto(e)));
  }


  deleteExpense(id: number): Observable<void> {
    return this.http
      .delete(`${this.apiUrl}/expenses/delete/${id}`, { responseType: 'text' })
      .pipe(map(() => undefined));
  }


  private toGasto(e: ExpenseApi): Gasto {
    return {
      id:          e.id,
      descripcion: e.description,
      monto:       e.amount,
      fecha:       e.date.substring(0, 10),
      categoria:   this.apiToCategoria[e.category] ?? 'Otros',
    };
  }


  private toExpenseApi(gasto: Gasto): ExpenseApi {
    return {
      id:          gasto.id ?? 0,
      description: gasto.descripcion,
      amount:      gasto.monto,
      date:        gasto.fecha,
      category:    this.categoriaToApi[gasto.categoria] ?? 5,
    };
  }



  login(username: string, password: string): Observable<boolean> {
    const params = new HttpParams()
      .set('username', username)
      .set('password', password);

    return this.http
      .get<LoginResponse>(`${this.apiUrl}/login`, { params })
      .pipe(
        tap((res) => {
          sessionStorage.setItem('auth_user', res.username);
          this.isAuthenticated.set(true);
        }),
        map(() => true),
        catchError(() => {
          this.isAuthenticated.set(false);
          return of(false);
        }),
      );
  }



  logout(): void {
    sessionStorage.removeItem('auth_user');
    this.isAuthenticated.set(false);
  }



  getUsername(): string | null {
    return sessionStorage.getItem('auth_user');
  }



  private hasToken(): boolean {
    return sessionStorage.getItem('auth_user') !== null;
  }
}
