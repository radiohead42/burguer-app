import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../services/products';
import { Observable } from 'rxjs';
import { IProduct } from '../../product.model';
import { AsyncPipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { MatDivider } from '@angular/material/divider';
import { MatButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [AsyncPipe, TranslatePipe, MatDivider, MatMiniFabButton, MatIcon, MatButton],
  selector: 'app-prodict',
  styleUrl: './prodict.scss',
  templateUrl: './prodict.html',
})
export class Prodict implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(Products);

  private idProduct = this.activatedRoute.snapshot.params['id'];
  private product: Observable<IProduct> = new Observable<IProduct>();

  addProduct(product: IProduct): void {
  }

  goBack(): void {
  }

  ngOnInit(): void {
    this.product = this.productsService.getProduct(this.idProduct);
  }

}
