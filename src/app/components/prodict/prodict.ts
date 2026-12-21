import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../services/products';
import { Observable } from 'rxjs';
import { IProduct } from '../../product.model';
import { AsyncPipe, Location, NgClass } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { MatDivider } from '@angular/material/divider';
import { MatButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';

@Component({
  imports: [AsyncPipe, TranslatePipe, MatDivider, MatMiniFabButton, MatIcon, MatButton, NgClass,MatCard, MatCardContent, MatCardImage],
  selector: 'app-prodict',
  styleUrl: './prodict.scss',
  templateUrl: './prodict.html',
})
export class Prodict implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(Products);
  private readonly location = inject(Location);

  private idProduct = this.activatedRoute.snapshot.params['id'];
  private product: Observable<IProduct> = new Observable<IProduct>();
  private quantity = signal(1);

  oneLessProduct() {
    this.quantity.update((value) => value - 1);
  }

  oneMoreProduct() {
    this.quantity.update((value) => value + 1);
  }

  addProduct(product: IProduct): void {
  }

  goBack(): void {
    this.location.back();
  }

  ngOnInit(): void {
    this.product = this.productsService.getProduct(this.idProduct);
  }

}
