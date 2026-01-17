import {BaseService} from '../../shared/services/base.service';
import {Injectable, inject} from '@angular/core';
import {Observable, of} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import { DemoModeService } from '../../shared/services/demo-mode.service';

@Injectable({
  providedIn: 'root'
})
export class AdminApiServices extends BaseService<any> {
  private demoService = inject(DemoModeService);

  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = `dashboard`;
  }

  getAdminSummary(): Observable<any> {
    // Modo demo: retornar resumen mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getDashboardSummary();
    }
    return this.http.get<any>(`${this.basePath}${this.resourceEndpoint}/summary`, this.httpOptions);
  }

  getAdminById(id: number): Observable<any> {
    // Modo demo: retornar datos mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getDashboardSummary();
    }
    return this.http.get<any>(`${this.basePath}${this.resourceEndpoint}/${id}/detail`, this.httpOptions);
  }

  updateAdmin(admin: Partial<any>): Observable<any> {
    // Modo demo: simular actualización
    if (this.demoService.isDemoMode()) {
      return of(admin);
    }
    return this.http.put<any>(`${this.basePath}${this.resourceEndpoint}/edit`, admin, this.httpOptions);
  }
}
