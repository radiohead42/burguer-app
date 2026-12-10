import { Routes } from '@angular/router';
import { Categories } from './components/categories/categories';
import { Prodict } from './components/prodict/prodict';
import { PayOrder } from './components/pay-order/pay-order';
import { Prodicts } from './components/prodicts/prodicts';

export const routes: Routes = [

  { path: 'categories', component: Categories },
  { path: 'products/category/:idCategory', component: Prodicts },
  { path: 'product/:id', component: Prodict },
  { path: 'pay-order', component: PayOrder },
  { path: '**:', redirectTo: 'categories' }

];
