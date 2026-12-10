import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { ICategory } from '../../models/category.models';

@Service()
export class Categorie {

  private readonly URL_BASE = `${environment.urlServer}/v1/categories`;
  private readonly http = inject(HttpClient);

  getCategories() {
    return this.http.get<ICategory[]>(this.URL_BASE);
  }

}
