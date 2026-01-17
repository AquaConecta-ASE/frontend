import { Injectable, inject } from '@angular/core';
import {BaseService} from '../../../shared/services/base.service';
import {HttpClient} from '@angular/common/http';
import {Resident} from '../model/resident.model';
import {environment} from '../../../../environments/environment';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import { DemoModeService } from '../../../shared/services/demo-mode.service';

@Injectable({
  providedIn: 'root'
})
export class ResidentApiServiceService extends BaseService<Resident>{
  private demoService = inject(DemoModeService);

  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = `${environment.serverBasePath}residents`;
  }

  //Selecciona los residentes de un proveedor, y todos los residentes tienen una suscripcion
  getAllResidentByProviderId(providerId: number): Observable<Resident[]> {
    // Modo demo: retornar residentes mock
    if (this.demoService.isDemoMode()) {
      return this.demoService.getResidents().pipe(
        map(residents => residents as Resident[])
      );
    }
    const url = `${this.resourceEndpoint}`;
    return this.http.get<Resident[]>(url, this.httpOptions);
  }
}
