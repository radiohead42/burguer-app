import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { IProduct } from '../../product.model';

@Service()
export class Products {

  private readonly URL_BASE = `${environment.urlServer}/v1/products`;
  private readonly http = inject(HttpClient);

  getProducts(categoryId: string) {
    return this.http.get<IProduct[]>(`${this.URL_BASE}/category/${categoryId}`);
  }

 getProduct(id: string) {
    return this.http.get<IProduct>(`${this.URL_BASE}/${id}`);
 }

}
