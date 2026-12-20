import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { IProduct } from '../../product.model';
import { Products } from '../services/products';
import { AsyncPipe } from '@angular/common';
import { MatCard, MatCardContent } from '@angular/material/card';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [AsyncPipe, MatCard, MatCardContent, TranslatePipe, RouterLink],
  selector: 'app-prodicts',
  styleUrl: './prodicts.scss',
  templateUrl: './prodicts.html',
})
export class Prodicts implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(Products);

  private idCategory = this.route.snapshot.params['idCategory'];

  private products: Observable<IProduct[]> = new Observable<IProduct[]>();

  ngOnInit(): void {
    this.products = this.productsService.getProducts(this.idCategory);
  }

}
