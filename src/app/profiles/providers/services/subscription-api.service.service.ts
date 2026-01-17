import { Injectable, inject } from '@angular/core';
import {BaseService} from '../../../shared/services/base.service';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import {Subscription} from '../model/subscription.model';
import { DemoModeService } from '../../../shared/services/demo-mode.service';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionApiServiceService extends BaseService<Subscription> {
  private demoService = inject(DemoModeService);

  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = `subscriptions`;
  }

  getAllSubscriptions() {
    // Modo demo: retornar suscripciones mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getSubscriptions().pipe(
        map(subs => subs as Subscription[])
      );
    }
    return this.getAll();
  }
  //
  getSubscriptionsByResidentId(residentId: number): Observable<Subscription[]> {
    // Modo demo: retornar suscripciones mock filtradas
    if (this.demoService.isDemoMode()) {
      return this.demoService.getSubscriptionsByResident(residentId).pipe(
        map(subs => subs as Subscription[])
      );
    }
    const url = `/residents/${residentId}/${this.resourceEndpoint}`;
    return this.http.get<Subscription[]>(url, this.httpOptions);
  }

}
