import { Injectable, inject } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { IssueReportModel } from '../model/issue-report.model';
import {BaseService} from '../../../shared/services/base.service';
import { DemoModeService } from '../../../shared/services/demo-mode.service';

@Injectable({
  providedIn: 'root'
})
export class ReportdataApiService extends BaseService<IssueReportModel> {
  private demoService = inject(DemoModeService);

  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = 'issue-reports';
  }

  getAllProviders(): Observable<any[]> {
    // Modo demo: retornar proveedores mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getProviders();
    }
    return this.http.get<any[]>(`${this.basePath}providers`, this.httpOptions);
  }

  /**
   * Obtiene el perfil del proveedor autenticado
   * Usa el endpoint /providers/me/profile con el token JWT
   * Devuelve: { id (providerId), userId, taxName, ruc, email, phone, etc. }
   */
  getProviderProfile(): Observable<any> {
    // Modo demo: retornar perfil mock
    if (this.demoService.isDemoMode()) {
      console.log('=== GET PROVIDER PROFILE (DEMO MODE - Issue Reports) ===');
      return this.demoService.getProviderProfile();
    }

    console.log('=== GET PROVIDER PROFILE (Issue Reports) ===');
    console.log('📡 Usando endpoint: /providers/me/profile');
    console.log('🔑 Autenticación: Token JWT en headers');
    
    const endpoint = `${this.basePath}providers/me/profile`;
    console.log('🌐 URL completa:', endpoint);
    
    return this.http.get<any>(endpoint, this.httpOptions);
  }

  /**
   * Obtiene los reportes filtrados por providerId
   * El backend debe filtrar por providerId en el query
   */
  getReportsByProviderId(providerId: number): Observable<IssueReportModel[]> {
    // Modo demo: retornar reportes mock
    if (this.demoService.isDemoMode()) {
      console.log('=== GET REPORTS BY PROVIDER ID (DEMO MODE) ===');
      return this.demoService.getIssueReports();
    }

    console.log('=== GET REPORTS BY PROVIDER ID ===');
    console.log('Provider ID:', providerId);
    console.log('Endpoint:', `${this.basePath}issue-reports`);
    console.log('Los reportes serán filtrados en el frontend por providerId:', providerId);
    
    return this.http.get<IssueReportModel[]>(`${this.basePath}issue-reports`, this.httpOptions);
  }

  getResidentById(residentId: number): Observable<any> {
    // Modo demo: buscar residente mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getResidentById(residentId);
    }
    return this.http.get<any>(`${this.basePath}residents/${residentId}`, this.httpOptions);
  }


  getReportById(id: string): Observable<IssueReportModel> {
    // Modo demo: buscar reporte mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getIssueReportById(id).pipe(
        map(report => report as IssueReportModel)
      );
    }
   return this.http.get<any>(`${this.basePath}issue-reports/${id}`, this.httpOptions);
  }

  updateReport(report: IssueReportModel): Observable<IssueReportModel> {
    // Modo demo: simular actualización
    if (this.demoService.isDemoMode()) {
      console.log('=== UPDATE REPORT (DEMO MODE) ===');
      return of(report);
    }
    return this.http.put<IssueReportModel>(`${this.basePath}issue-reports/${report.id}`, report, this.httpOptions)
  }

  getAllReports(): Observable<IssueReportModel[]> {
    // Modo demo: retornar reportes mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getIssueReports();
    }
    return this.getAll();
  }


}
