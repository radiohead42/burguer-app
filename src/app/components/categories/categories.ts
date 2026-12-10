import { Component, inject } from '@angular/core';
import { Categorie } from '../services/categorie';
import { Observable } from 'rxjs';
import { ICategory } from '../../models/category.models';
import { AsyncPipe } from '@angular/common';
import { MatCard, MatCardContent } from '@angular/material/card';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [AsyncPipe, MatCard, MatCardContent, TranslatePipe, RouterLink],
  selector: 'app-categories',
  styleUrl: './categories.scss',
  templateUrl: './categories.html',
})
export class Categories {

  private readonly categoriesService = inject(Categorie);

  public categories: Observable<ICategory[]> = this.categoriesService.getCategories();

}
