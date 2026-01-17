import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { SubscriptionModel } from '../models/subscription.model';
import { BaseService } from '../../../shared/services/base.service';
import { DemoModeService } from '../../../shared/services/demo-mode.service';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService extends BaseService<SubscriptionModel> {
  private demoService = inject(DemoModeService);

  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = 'subscriptions';
  }

  getSubscriptionsByResidentId(residentId: number): Observable<SubscriptionModel[]> {
    // Modo demo: retornar suscripciones mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getSubscriptionsByResident(residentId).pipe(
        map(subs => subs as SubscriptionModel[])
      );
    }
    const url = `${this.basePath}residents/${residentId}/subscriptions`;
    return this.http.get<SubscriptionModel[]>(url, this.httpOptions);
  }

  getAllSubscriptions(): Observable<SubscriptionModel[]> {
    // Modo demo: retornar suscripciones mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getSubscriptions().pipe(
        map(subs => subs as SubscriptionModel[])
      );
    }
    return this.http.get<SubscriptionModel[]>(`${this.basePath}${this.resourceEndpoint}`, this.httpOptions);
  }

  getSubscriptionById(id: number): Observable<SubscriptionModel> {
    // Modo demo: buscar suscripción mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getSubscriptions().pipe(
        map(subs => {
          const sub = subs.find(s => s.id === id);
          if (!sub) throw new Error(`Subscription with ID ${id} not found`);
          return sub as SubscriptionModel;
        })
      );
    }
    return this.http.get<SubscriptionModel>(`${this.basePath}${this.resourceEndpoint}/${id}`, this.httpOptions);
  }
  createSubscription(data: { residentId: number; waterTankSize: number }): Observable<any> {
    // Modo demo: simular creación
    if (this.demoService.isDemoMode()) {
      console.log('=== CREATE SUBSCRIPTION (DEMO MODE) ===');
      return of({ ...data, id: Date.now(), status: 'ACTIVE' });
    }
    const url = `${this.basePath}${this.resourceEndpoint}`;
    return this.http.post(url, data, this.httpOptions);
  }
}
