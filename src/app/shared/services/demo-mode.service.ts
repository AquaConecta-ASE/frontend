import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

export interface MockData {
  provider: any;
  providers: any[];
  residents: any[];
  waterRequests: any[];
  issueReports: any[];
  subscriptions: any[];
  sensorEvents: any[];
  predictions: any[];
  consumptionHistory: any[];
  dashboardSummary: any;
  demoUser: any;
}

@Injectable({
  providedIn: 'root'
})
export class DemoModeService {
  private readonly DEMO_MODE_KEY = 'demo_mode';
  private readonly DEMO_USER_KEY = 'auth_user';
  private readonly DEMO_TOKEN_KEY = 'auth_token';
  
  private isDemoModeSubject = new BehaviorSubject<boolean>(this.checkDemoMode());
  public isDemoMode$ = this.isDemoModeSubject.asObservable();
  
  private mockDataSubject = new BehaviorSubject<MockData | null>(null);
  public mockData$ = this.mockDataSubject.asObservable();
  
  private mockDataLoaded = false;

  constructor(private http: HttpClient) {
    // Cargar datos mock al inicializar si está en modo demo
    if (this.isDemoMode()) {
      this.loadMockData().subscribe();
    }
  }

  /**
   * Verifica si el modo demo está activo
   */
  isDemoMode(): boolean {
    return localStorage.getItem(this.DEMO_MODE_KEY) === 'true';
  }

  /**
   * Verifica el modo demo desde localStorage
   */
  private checkDemoMode(): boolean {
    return localStorage.getItem(this.DEMO_MODE_KEY) === 'true';
  }

  /**
   * Activa el modo demo y establece un usuario demo
   */
  activateDemoMode(): Observable<boolean> {
    return this.loadMockData().pipe(
      tap(data => {
        if (data) {
          // Guardar configuración de modo demo
          localStorage.setItem(this.DEMO_MODE_KEY, 'true');
          
          // Crear usuario demo con providerId
          const demoUser = {
            id: data.demoUser.id,
            username: data.demoUser.username,
            email: data.demoUser.email,
            auth0Id: data.demoUser.auth0Id,
            providerId: data.demoUser.providerId,
            firstName: data.demoUser.firstName,
            lastName: data.demoUser.lastName
          };
          
          // Guardar usuario demo
          localStorage.setItem(this.DEMO_USER_KEY, JSON.stringify(demoUser));
          
          // Crear token demo (simulado)
          localStorage.setItem(this.DEMO_TOKEN_KEY, 'demo_token_' + Date.now());
          
          this.isDemoModeSubject.next(true);
          console.log('✅ Modo demo activado con usuario:', demoUser);
        }
      }),
      map(data => !!data),
      catchError(error => {
        console.error('Error activando modo demo:', error);
        return of(false);
      })
    );
  }

  /**
   * Desactiva el modo demo y limpia el localStorage
   */
  deactivateDemoMode(): void {
    localStorage.removeItem(this.DEMO_MODE_KEY);
    localStorage.removeItem(this.DEMO_USER_KEY);
    localStorage.removeItem(this.DEMO_TOKEN_KEY);
    this.isDemoModeSubject.next(false);
    this.mockDataSubject.next(null);
    this.mockDataLoaded = false;
    console.log('❌ Modo demo desactivado');
  }

  /**
   * Carga los datos mock desde el archivo JSON
   */
  loadMockData(): Observable<MockData | null> {
    if (this.mockDataLoaded && this.mockDataSubject.value) {
      return of(this.mockDataSubject.value);
    }

    return this.http.get<MockData>('/assets/data/mock-data.json').pipe(
      tap(data => {
        this.mockDataSubject.next(data);
        this.mockDataLoaded = true;
        console.log('📦 Datos mock cargados:', data);
      }),
      catchError(error => {
        console.error('Error cargando datos mock:', error);
        return of(null);
      })
    );
  }

  /**
   * Obtiene los datos mock actuales
   */
  getMockData(): MockData | null {
    return this.mockDataSubject.value;
  }

  /**
   * Obtiene los datos mock como Observable
   */
  getMockDataAsync(): Observable<MockData | null> {
    if (this.mockDataLoaded) {
      return of(this.mockDataSubject.value);
    }
    return this.loadMockData();
  }

  // ============ MÉTODOS DE ACCESO A DATOS MOCK ============

  /**
   * Obtiene el perfil del proveedor demo
   */
  getProviderProfile(): Observable<any> {
    return this.getMockDataAsync().pipe(
      map(data => data?.provider || null)
    );
  }

  /**
   * Obtiene todos los proveedores
   */
  getProviders(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.providers || [])
    );
  }

  /**
   * Obtiene todos los residentes
   */
  getResidents(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.residents || [])
    );
  }

  /**
   * Obtiene un residente por ID
   */
  getResidentById(id: number): Observable<any> {
    return this.getMockDataAsync().pipe(
      map(data => data?.residents?.find(r => r.id === id) || null)
    );
  }

  /**
   * Obtiene todas las solicitudes de agua
   */
  getWaterRequests(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.waterRequests || [])
    );
  }

  /**
   * Obtiene todos los reportes de incidencias
   */
  getIssueReports(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.issueReports || [])
    );
  }

  /**
   * Obtiene un reporte por ID
   */
  getIssueReportById(id: number | string): Observable<any> {
    return this.getMockDataAsync().pipe(
      map(data => data?.issueReports?.find(r => r.id === Number(id)) || null)
    );
  }

  /**
   * Obtiene las suscripciones
   */
  getSubscriptions(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.subscriptions || [])
    );
  }

  /**
   * Obtiene suscripciones por residente
   */
  getSubscriptionsByResident(residentId: number): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.subscriptions?.filter(s => s.residentId === residentId) || [])
    );
  }

  /**
   * Obtiene eventos de sensores
   */
  getSensorEvents(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.sensorEvents || [])
    );
  }

  /**
   * Obtiene eventos de sensor por dispositivo
   */
  getSensorEventsByDevice(deviceId: number): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.sensorEvents?.filter(e => e.deviceId === deviceId) || [])
    );
  }

  /**
   * Obtiene predicciones
   */
  getPredictions(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.predictions || [])
    );
  }

  /**
   * Obtiene predicción por suscripción
   */
  getPredictionBySubscription(subscriptionId: number): Observable<any> {
    return this.getMockDataAsync().pipe(
      map(data => data?.predictions?.find(p => p.subscriptionId === subscriptionId) || null)
    );
  }

  /**
   * Obtiene predicciones por residente
   */
  getPredictionsByResident(residentId: number): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.predictions?.filter(p => p.residentId === residentId) || [])
    );
  }

  /**
   * Obtiene historial de consumo
   */
  getConsumptionHistory(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => data?.consumptionHistory || [])
    );
  }

  /**
   * Obtiene resumen del dashboard
   */
  getDashboardSummary(): Observable<any> {
    return this.getMockDataAsync().pipe(
      map(data => data?.dashboardSummary || null)
    );
  }

  /**
   * Obtiene datos completos de sensores (combinando residentes, suscripciones y eventos)
   */
  getCompleteSensorData(): Observable<any[]> {
    return this.getMockDataAsync().pipe(
      map(data => {
        if (!data) return [];
        
        return data.residents.map(resident => {
          const residentSubscriptions = data.subscriptions.filter(s => s.residentId === resident.id);
          const deviceIds = residentSubscriptions.map(s => s.deviceId);
          const residentEvents = data.sensorEvents.filter(e => deviceIds.includes(e.deviceId));
          
          return {
            resident: {
              id: resident.id,
              firstName: resident.firstName,
              lastName: resident.lastName,
              phone: resident.phone,
              address: resident.direction,
              documentNumber: resident.documentNumber,
              providerId: resident.providerId,
              userId: resident.userId,
              username: resident.username,
              password: resident.password
            },
            subscriptions: residentSubscriptions,
            sensorEvents: residentEvents
          };
        });
      })
    );
  }
}
